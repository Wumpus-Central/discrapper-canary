n.d(t, { qu: () => ej, Lg: () => ep, nH: () => eh, ZP: () => ev, Nz: () => eA, pw: () => eP });
var r,
    i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(855986),
    c = n(462887),
    u = n(834730),
    m = n(251843),
    d = n(140735),
    g = n(707554),
    I = n(736653),
    x = n(793574),
    T = n(688810),
    f = n(536071),
    p = n(773669),
    h = n(287809),
    E = n(166403),
    A = n(224016),
    v = n(217392),
    R = n(526292),
    P = n(515981),
    j = n(778712),
    y = n(775602),
    N = n(418200),
    _ = n(810498),
    S = n(298305),
    C = n(420754);
function b() {
    let e = (0, o.bG)([y.Ay], () => y.Ay.useReducedMotion),
        { claimableRewards: t } = (0, N.Pv)(),
        n;
    if (null == n || null == t || 0 === t.length) return null;
    let r = (0, _.gc)(n.getBannerImageUrl?.()),
        l = (0, _.K5)(n.gradientConfig, { defaultAngle: 180 });
    return (0, i.jsxs)("div", {
        className: C.us,
        style: r ?? l,
        children: [
            (0, i.jsxs)("div", {
                className: C.ZR,
                children: [
                    (0, i.jsx)(u.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        children: n.heading(),
                    }),
                    null != n.subheading &&
                        (0, i.jsx)(u.E, {
                            variant: "body-sm/normal",
                            color: "text-overlay-light",
                            children: n.subheading(t.length),
                        }),
                ],
            }),
            (0, i.jsx)("div", {
                className: C.my,
                children: (0, i.jsx)(S.A, {
                    maxRewardImageSrc: n.getImageUrl(!0, e),
                    claimableRewards: t,
                    size: j._3.SIZE_80,
                }),
            }),
        ],
    });
}
var M = n(589152),
    U = n(423814),
    L = n(77528),
    k = n(483566),
    O = n(511484),
    w = n(774774),
    D = n(349563),
    G = n(97808),
    F = n(854627),
    B = n(146587),
    H = n(896423);
function V() {
    let e = (0, M.b)().slice(0, 3),
        t = e[0],
        { avatarSrc: n, eventHandlers: r } = (0, F.A)({ userId: t?.id, size: j._3.SIZE_24, animateOnHover: !0 });
    function a(e) {
        return null != e.globalName ? e.globalName : e.username;
    }
    let s = l.useMemo(
        () =>
            e.length >= 2
                ? B.intl.formatToPlainString(B.t.c7ETJH, { username: a(e[0]) })
                : 1 === e.length
                  ? B.intl.formatToPlainString(B.t.dpjXPL, { username: a(e[0]) })
                  : "",
        [e],
    );
    return 0 === e.length
        ? null
        : (0, i.jsxs)("div", {
              className: H.kL,
              children: [
                  (0, i.jsx)(G.eu, {
                      className: H.__invalid_icon,
                      src: n,
                      "aria-label": t.username,
                      size: j._3.SIZE_24,
                      ...r,
                  }),
                  (0, i.jsx)(u.E, {
                      className: H.Qq,
                      variant: "body-sm/normal",
                      color: "text-overlay-light",
                      children: s,
                  }),
              ],
          });
}
var Z = n(214947),
    W = n(403581),
    Y = n(104510),
    z = n(22231),
    K = n(95635),
    J = n(343032),
    Q = n(460905),
    q = n(183623),
    X = n(861004),
    $ = n(927578),
    ee = n(682901);
n(88001);
var et = n(707328);
let en = [
        { Icon: Z.FriendsIcon, getText: () => B.intl.formatToPlainString(et.default.eP3Ar7, { totalSeats: 6 }) },
        { Icon: W.NitroWheelIcon, getText: () => B.intl.string(et.default.woz1Kg) },
        { Icon: Y.BoostGemIcon, getText: () => B.intl.string(et.default.QnbVrt) },
        { Icon: z.PencilIcon, getText: () => B.intl.string(et.default["409DEa"]) },
    ],
    er = [
        { Icon: Z.FriendsIcon, getText: () => B.intl.formatToPlainString(et.default.eP3Ar7, { totalSeats: 6 }) },
        {
            Icon: K.UploadIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: J.SuperReactionIcon, getText: () => B.intl.string(B.t["taMwg/"]) },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: q.ScreenArrowIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: Y.BoostGemIcon, getText: () => B.intl.formatToPlainString(et.default.HVCRVf, { numBoosts: 2 }) },
        { Icon: X.UserSquareIcon, getText: () => B.intl.string(B.t.CNIZfy) },
    ],
    ei = [
        {
            Icon: K.UploadIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: J.SuperReactionIcon, getText: () => B.intl.string(B.t["taMwg/"]) },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: q.ScreenArrowIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: X.UserSquareIcon, getText: () => B.intl.string(B.t.CNIZfy) },
    ];
var el = n(118751),
    ea = n(933832);
let es = [
        { Icon: ea.CheckmarkLargeIcon, getText: () => B.intl.string(B.t.kpMomJ) },
        {
            Icon: ea.CheckmarkLargeIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: ea.CheckmarkLargeIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: ea.CheckmarkLargeIcon, getText: () => B.intl.string(B.t.zTk8Ul) },
    ],
    eo = [
        {
            Icon: Y.BoostGemIcon,
            getText: function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "en-US";
                return B.intl.formatToPlainString(B.t["T9RTr/"], { numBoosts: 2, percentageOff: (0, el.l9)(e, 0.3) });
            },
        },
        {
            Icon: K.UploadIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: q.ScreenArrowIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: X.UserSquareIcon, getText: () => B.intl.string(B.t.CNIZfy) },
    ],
    ec = [
        {
            Icon: K.UploadIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: J.SuperReactionIcon, getText: () => B.intl.string(B.t["taMwg/"]) },
        { Icon: q.ScreenArrowIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: X.UserSquareIcon, getText: () => B.intl.string(B.t.CNIZfy) },
    ],
    eu = [
        {
            Icon: K.UploadIcon,
            getText: () =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: J.SuperReactionIcon, getText: () => B.intl.string(B.t["taMwg/"]) },
        { Icon: q.ScreenArrowIcon, getText: () => B.intl.string(B.t.W180bY) },
        { Icon: Y.BoostGemIcon, getText: () => B.intl.string(B.t.cdfuUU) },
        { Icon: X.UserSquareIcon, getText: () => B.intl.string(B.t.CNIZfy) },
    ],
    em = [
        { Icon: ea.CheckmarkLargeIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        {
            Icon: ea.CheckmarkLargeIcon,
            getText: (e, t) =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_0, {
                        useSpace: !1,
                        isEclairUploadLimitRaised: t?.isEclairUploadLimitRaised,
                    }),
                }),
            isTier0UploadItem: !0,
        },
        { Icon: ea.CheckmarkLargeIcon, getText: () => B.intl.string(B.t.Uukj4o) },
    ],
    ed = [
        {
            Icon: K.UploadIcon,
            getText: (e, t) =>
                B.intl.formatToPlainString(B.t.p8QVLT, {
                    maxUploadPremium: (0, $.EJ)(ee.PremiumTypes.TIER_0, {
                        useSpace: !1,
                        isEclairUploadLimitRaised: t?.isEclairUploadLimitRaised,
                    }),
                }),
            isTier0UploadItem: !0,
        },
        { Icon: Q.ReactionIcon, getText: () => B.intl.string(B.t.KjrZ8Z) },
        { Icon: J.SuperReactionIcon, getText: () => B.intl.string(B.t["taMwg/"]) },
        { Icon: W.NitroWheelIcon, getText: () => B.intl.string(B.t["8ukxAW"]) },
    ];
var eg = n(222719),
    eI = n(838541),
    ex = n(367740),
    eT = n(174788);
function ef(e) {
    let {
        Icon: t,
        text: n,
        isNew: r = !1,
        showBetaBadge: l = !1,
        className: a,
        textVariant: o,
        isApplicationHome: c,
        enablePremiumBrandRefresh: m,
    } = e;
    return (0, i.jsxs)("div", {
        className: s()(a, { [eT.featureItem]: m, [eT.featureItemApplicationHome]: m && c }),
        children: [
            (0, i.jsx)(t, { className: m ? ex.hi : ex.Kk, color: "currentColor" }),
            (0, i.jsx)(P.I, {
                showBadge: l,
                children: (0, i.jsx)(u.E, {
                    variant: o ?? "body-md/normal",
                    color: m || c ? "currentColor" : "text-overlay-light",
                    children: n,
                }),
            }),
            r ? (0, i.jsx)(f.A, { className: ex.OC, forceUseColorForSparkles: !0, variant: "inverted" }) : null,
        ],
    });
}
function ep(e) {
    let { isApplicationHome: t, textVariant: n } = e;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            t &&
                (0, i.jsx)(u.E, {
                    variant: "body-sm/semibold",
                    className: eT.tier2ApplicationHomeSubheader,
                    children: B.intl.string(et.default.ItfIa5),
                }),
            en.map((e, r) => {
                let { Icon: l, getText: a } = e;
                return (0, i.jsx)(
                    ef,
                    { Icon: l, text: a(), textVariant: n, enablePremiumBrandRefresh: !0, isApplicationHome: t },
                    r,
                );
            }),
        ],
    });
}
function eh(e) {
    let { isApplicationHome: t, enablePremiumBrandRefresh: n, textVariant: r, showEclairUploadLimit: l = !1 } = e,
        a = (0, k.Z)("Tier0FeatureItems", { showEclairUploadLimit: l }),
        s = t && !n ? em : ed;
    return (0, i.jsx)(i.Fragment, {
        children: s.map((e, l) => {
            let { Icon: s, getText: o, isTier0UploadItem: c } = e;
            return (0, i.jsx)(
                ef,
                {
                    Icon: s,
                    text: o(void 0, { isEclairUploadLimitRaised: a }),
                    showBetaBadge: a && !0 === c,
                    className: t && !n ? ex.dT : ex.HW,
                    textVariant: r ?? (t && !n ? "body-sm/normal" : void 0),
                    enablePremiumBrandRefresh: n,
                    isApplicationHome: t,
                },
                l,
            );
        }),
    });
}
function eE(e) {
    let { showWumpus: t, ctaButton: n, showYearlyPrice: r, className: l, isGift: a = !1, priceOptions: c } = e,
        u = (0, o.bG)([E.A], () => E.A.getPremiumTypeSubscription()),
        I = (0, o.bG)([h.default], () => h.default.getCurrentUser()),
        x = (0, L.V)(),
        T = x?.subscriptionTrial?.skuId,
        f = !!u?.hasActiveTrial,
        p = f ? I?.premiumType : null,
        A = null != T || f,
        R = (0, w.Lj)(p, T);
    return (0, i.jsxs)("div", {
        className: s()(ex.Vd, ex.Nr, l, { [ex.vt]: !a && A, [ex.lr]: !a && A }),
        children: [
            !a &&
                null != R &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(w.e4, { text: R, className: ex.LW, colorOptions: w.at.PREMIUM_TIER_0_WHITE_FILL }),
                        (0, i.jsx)("div", { className: ex.o4 }),
                    ],
                }),
            t
                ? (0, i.jsx)("div", {
                      className: ex.wp,
                      children: (0, i.jsx)(m._, {
                          src: "/assets/dc589b1488adf4e7.svg",
                          alt: B.intl.string(B.t["02VBaY"]),
                          mediaLayoutType: eI.d.RESPONSIVE,
                          width: 270,
                          height: 242,
                          zoomable: !1,
                          imageClassName: ex.Fm,
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(d.A, { children: (0, i.jsx)(g.H, { children: B.intl.string(B.t["t9uG/o"]) }) }),
                            (0, i.jsx)(v.A, { className: s()(ex.DD, ex.ZD) }),
                            (0, i.jsx)(eg.A, {
                                isGift: a,
                                premiumTier: ee.PremiumTypes.TIER_0,
                                offerType: ee.Vk.PREMIUM_TRIAL,
                                offerTierMatchesCard: T === ee.pe.TIER_0,
                                showYearlyPrice: r,
                                priceOptions: c,
                                headingVariant: "heading-sm/medium",
                                headingColor: "text-overlay-light",
                            }),
                        ],
                    }),
                    (0, i.jsx)("div", { children: (0, i.jsx)(eh, { showEclairUploadLimit: !a }) }),
                ],
            }),
            a || T !== ee.pe.TIER_0 ? null : (0, i.jsx)(D.Wy, { tier: ee.PremiumTypes.TIER_0 }),
            n,
        ],
    });
}
var eA =
    (((r = {})[(r.DEFAULT = 0)] = "DEFAULT"),
    (r[(r.BOOSTING = 1)] = "BOOSTING"),
    (r[(r.FRACTIONAL_PREMIUM = 2)] = "FRACTIONAL_PREMIUM"),
    (r[(r.APPLICATION_HOME = 3)] = "APPLICATION_HOME"),
    (r[(r.PREMIUM_GROUP_PRIMARY = 4)] = "PREMIUM_GROUP_PRIMARY"),
    (r[(r.PREMIUM_GROUP_MEMBER = 5)] = "PREMIUM_GROUP_MEMBER"),
    r);
function ev(e) {
    let {
            featureSet: t = 0,
            isModal: n = !1,
            isGift: r = !1,
            enablePremiumBrandRefresh: l = !1,
            isApplicationHome: a = !1,
            firstFeatureItemClassName: c,
            textVariant: m,
        } = e,
        d = (0, o.bG)([p.default], () => p.default.locale),
        g = (0, M.b)(),
        I = !l && n && !r && g.length > 0,
        x = 3 === t || (0 === t && l && a),
        T = (function () {
            switch (t) {
                case 3:
                    return es;
                case 1:
                    return eo;
                case 2:
                    return ec;
                case 4:
                    return er;
                case 5:
                    return ei;
                default:
                    return eu;
            }
        })();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            x &&
                (0, i.jsx)(u.E, {
                    variant: "body-sm/semibold",
                    className: l ? eT.tier2ApplicationHomeSubheader : ex.RQ,
                    children: B.intl.string(B.t.AozD3Q),
                }),
            T.map((e, n) => {
                let { Icon: r, getText: o } = e;
                return (0, i.jsx)(
                    ef,
                    {
                        Icon: r,
                        text: o(d),
                        className: s()(3 === t ? ex.dT : ex.HW, 0 === n ? c : void 0),
                        textVariant: m ?? (3 === t ? "body-sm/normal" : void 0),
                        isApplicationHome: a,
                        enablePremiumBrandRefresh: l,
                    },
                    n,
                );
            }),
            I && (3 === t || 0 === t) && (0, i.jsx)(V, {}),
        ],
    });
}
function eR(e) {
    let {
            showWumpus: t,
            ctaButton: n,
            showYearlyPrice: r,
            featureSet: l = 0,
            className: a,
            isGift: u = !1,
            isModal: x = !1,
            priceOptions: T,
            showPromotionalGiftBanner: f = !1,
        } = e,
        p = (0, o.bG)([E.A], () => E.A.getPremiumTypeSubscription()),
        v = (0, o.bG)([h.default], () => h.default.getCurrentUser()),
        P = (0, L.V)(),
        j = P?.subscriptionTrial?.skuId,
        y = p?.hasActiveTrial ? v?.premiumType : null,
        N = (0, R.ar)(),
        _ = (0, U.O)(),
        S = (0, R.k5)(),
        C = null != j || null != y ? ee.Vk.PREMIUM_TRIAL : null != _ || S ? ee.Vk.PREMIUM_DISCOUNT : null,
        M = !u && N,
        k,
        G = k?.getBackgroundImageUrl?.(),
        F = k?.getCardImageUrl?.(),
        H = (0, c.q)((0, I.Ay)()),
        V = H ? w.at.PREMIUM_TIER_2_OLD_GRADIENT_FILL_LIGHT_MODE : w.at.PREMIUM_TIER_2_WHITE_FILL,
        Z = (0, w.rm)(S, y, _, P, j),
        W = M && !H ? ex.on : void 0;
    return (0, i.jsxs)("div", {
        className: s()(ex.Nr, ex.hA, a, { [ex.J5]: M, [ex.lr]: M, [ex.jx]: f, [ex.ud]: f && null != F }),
        children: [
            f && null !== F && (0, i.jsx)("img", { className: ex.Cr, alt: "", src: F }),
            f && null !== G && (0, i.jsx)("img", { className: ex.gx, alt: "", src: G }),
            !u &&
                null != Z &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(w.e4, { text: Z, className: ex.LW, colorOptions: V }),
                        (0, i.jsx)("div", { className: W }),
                    ],
                }),
            t
                ? (0, i.jsx)("div", {
                      className: ex.wp,
                      children: (0, i.jsx)(m._, {
                          src: "/assets/e958f5c07cd6f090.svg",
                          alt: B.intl.string(B.t.XP8vWR),
                          mediaLayoutType: eI.d.RESPONSIVE,
                          width: 270,
                          height: 242,
                          zoomable: !1,
                          imageClassName: ex.Fm,
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                children: [
                    (0, i.jsxs)("div", {
                        children: [
                            (0, i.jsx)(d.A, { children: (0, i.jsx)(g.H, { children: B.intl.string(B.t.lG6a5x) }) }),
                            (0, i.jsx)(A.A, { className: s()(ex.DD, ex.$l) }),
                            (0, i.jsx)(eg.A, {
                                isGift: u,
                                premiumTier: ee.PremiumTypes.TIER_2,
                                offerType: C,
                                offerTierMatchesCard: j === ee.pe.TIER_2 || (0, O.U9)(_, ee.pe.TIER_2),
                                showYearlyPrice: r,
                                priceOptions: T,
                                headingVariant: "heading-sm/medium",
                                headingColor: "text-overlay-light",
                            }),
                        ],
                    }),
                    (0, i.jsx)("div", { children: (0, i.jsx)(ev, { featureSet: l, isModal: x, isGift: u }) }),
                ],
            }),
            u || (j !== ee.pe.TIER_2 && null == _) ? null : (0, i.jsx)(D.Wy, { tier: ee.PremiumTypes.TIER_2 }),
            n,
            f && (0, i.jsx)(b, {}),
        ],
    });
}
function eP(e) {
    return (t) => {
        null != e && ("function" == typeof e ? e(t) : e.hasOwnProperty("current") && (e.current = t));
    };
}
function ej(e) {
    let { innerRef: t, className: n, tier0CTAButton: r, tier2CTAButton: l } = e,
        { analyticsLocations: a } = (0, T.Ay)(x.A.PREMIUM_MARKETING_TIER_CARD),
        o = eP(t);
    return (0, i.jsx)(T.f5, {
        value: a,
        children: (0, i.jsxs)("div", {
            ref: o,
            className: s()(ex.Zo, n),
            children: [
                (0, i.jsx)(eE, { showWumpus: !0, ctaButton: r }),
                (0, i.jsx)(eR, { showWumpus: !0, ctaButton: l }),
            ],
        }),
    });
}
