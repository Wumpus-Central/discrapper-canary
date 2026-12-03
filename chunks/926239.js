n.d(t, { qu: () => eR, Lg: () => eT, nH: () => ef, ZP: () => eE, Nz: () => eh, pw: () => eP });
var r,
    l = n(477900),
    i = n(582128),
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
    P = n(217392),
    R = n(526292),
    j = n(778712),
    v = n(775602),
    N = n(418200),
    y = n(810498),
    _ = n(298305),
    S = n(420754);
function M() {
    let e = (0, o.bG)([v.Ay], () => v.Ay.useReducedMotion),
        { claimableRewards: t } = (0, N.Pv)(),
        n;
    if (null == n || null == t || 0 === t.length) return null;
    let r = (0, y.gc)(n.getBannerImageUrl?.()),
        i = (0, y.K5)(n.gradientConfig, { defaultAngle: 180 });
    return (0, l.jsxs)("div", {
        className: S.us,
        style: r ?? i,
        children: [
            (0, l.jsxs)("div", {
                className: S.ZR,
                children: [
                    (0, l.jsx)(u.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        children: n.heading(),
                    }),
                    null != n.subheading &&
                        (0, l.jsx)(u.E, {
                            variant: "body-sm/normal",
                            color: "text-overlay-light",
                            children: n.subheading(t.length),
                        }),
                ],
            }),
            (0, l.jsx)("div", {
                className: S.my,
                children: (0, l.jsx)(_.A, {
                    maxRewardImageSrc: n.getImageUrl(!0, e),
                    claimableRewards: t,
                    size: j._3.SIZE_80,
                }),
            }),
        ],
    });
}
var C = n(589152),
    b = n(423814),
    U = n(77528),
    L = n(511484),
    k = n(774774),
    O = n(349563),
    w = n(97808),
    D = n(854627),
    G = n(792996),
    F = n(896423);
function H() {
    let e = (0, C.b)().slice(0, 3),
        t = e[0],
        { avatarSrc: n, eventHandlers: r } = (0, D.A)({ userId: t?.id, size: j._3.SIZE_24, animateOnHover: !0 });
    function a(e) {
        return null != e.globalName ? e.globalName : e.username;
    }
    let s = i.useMemo(
        () =>
            e.length >= 2
                ? G.intl.formatToPlainString(G.t.c7ETJH, { username: a(e[0]) })
                : 1 === e.length
                  ? G.intl.formatToPlainString(G.t.dpjXPL, { username: a(e[0]) })
                  : "",
        [e],
    );
    return 0 === e.length
        ? null
        : (0, l.jsxs)("div", {
              className: F.kL,
              children: [
                  (0, l.jsx)(w.eu, {
                      className: F.__invalid_icon,
                      src: n,
                      "aria-label": t.username,
                      size: j._3.SIZE_24,
                      ...r,
                  }),
                  (0, l.jsx)(u.E, {
                      className: F.Qq,
                      variant: "body-sm/normal",
                      color: "text-overlay-light",
                      children: s,
                  }),
              ],
          });
}
var V = n(214947),
    B = n(403581),
    W = n(104510),
    Z = n(22231),
    Y = n(95635),
    z = n(343032),
    K = n(460905),
    J = n(183623),
    Q = n(861004),
    q = n(463057),
    X = n(682901);
n(88001);
var $ = n(707328);
let ee = [
        { Icon: V.FriendsIcon, getText: () => G.intl.formatToPlainString($.default.eP3Ar7, { totalSeats: 6 }) },
        { Icon: B.NitroWheelIcon, getText: () => G.intl.string($.default.woz1Kg) },
        { Icon: W.BoostGemIcon, getText: () => G.intl.string($.default.QnbVrt) },
        { Icon: Z.PencilIcon, getText: () => G.intl.string($.default["409DEa"]) },
    ],
    et = [
        { Icon: V.FriendsIcon, getText: () => G.intl.formatToPlainString($.default.eP3Ar7, { totalSeats: 6 }) },
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: z.SuperReactionIcon, getText: () => G.intl.string(G.t["taMwg/"]) },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: J.ScreenArrowIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: W.BoostGemIcon, getText: () => G.intl.formatToPlainString($.default.HVCRVf, { numBoosts: 2 }) },
        { Icon: Q.UserSquareIcon, getText: () => G.intl.string(G.t.CNIZfy) },
    ],
    en = [
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: z.SuperReactionIcon, getText: () => G.intl.string(G.t["taMwg/"]) },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: J.ScreenArrowIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: Q.UserSquareIcon, getText: () => G.intl.string(G.t.CNIZfy) },
    ];
var er = n(118751),
    el = n(933832);
let ei = [
        { Icon: el.CheckmarkLargeIcon, getText: () => G.intl.string(G.t.kpMomJ) },
        {
            Icon: el.CheckmarkLargeIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: el.CheckmarkLargeIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: el.CheckmarkLargeIcon, getText: () => G.intl.string(G.t.zTk8Ul) },
    ],
    ea = [
        {
            Icon: W.BoostGemIcon,
            getText: function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "en-US";
                return G.intl.formatToPlainString(G.t["T9RTr/"], { numBoosts: 2, percentageOff: (0, er.l9)(e, 0.3) });
            },
        },
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: J.ScreenArrowIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: Q.UserSquareIcon, getText: () => G.intl.string(G.t.CNIZfy) },
    ],
    es = [
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: z.SuperReactionIcon, getText: () => G.intl.string(G.t["taMwg/"]) },
        { Icon: J.ScreenArrowIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: Q.UserSquareIcon, getText: () => G.intl.string(G.t.CNIZfy) },
    ],
    eo = [
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
        },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: z.SuperReactionIcon, getText: () => G.intl.string(G.t["taMwg/"]) },
        { Icon: J.ScreenArrowIcon, getText: () => G.intl.string(G.t.W180bY) },
        { Icon: W.BoostGemIcon, getText: () => G.intl.string(G.t.cdfuUU) },
        { Icon: Q.UserSquareIcon, getText: () => G.intl.string(G.t.CNIZfy) },
    ],
    ec = [
        { Icon: el.CheckmarkLargeIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        {
            Icon: el.CheckmarkLargeIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_0, { useSpace: !1 }),
                }),
        },
        { Icon: el.CheckmarkLargeIcon, getText: () => G.intl.string(G.t.Uukj4o) },
    ],
    eu = [
        {
            Icon: Y.UploadIcon,
            getText: () =>
                G.intl.formatToPlainString(G.t.p8QVLT, {
                    maxUploadPremium: (0, q.EJ)(X.PremiumTypes.TIER_0, { useSpace: !1 }),
                }),
        },
        { Icon: K.ReactionIcon, getText: () => G.intl.string(G.t.KjrZ8Z) },
        { Icon: z.SuperReactionIcon, getText: () => G.intl.string(G.t["taMwg/"]) },
        { Icon: B.NitroWheelIcon, getText: () => G.intl.string(G.t["8ukxAW"]) },
    ];
var em = n(222719),
    ed = n(838541),
    eg = n(367740),
    eI = n(174788);
function ex(e) {
    let {
        Icon: t,
        text: n,
        isNew: r = !1,
        className: i,
        textVariant: a,
        isApplicationHome: o,
        enablePremiumBrandRefresh: c,
    } = e;
    return (0, l.jsxs)("div", {
        className: s()(i, { [eI.featureItem]: c, [eI.featureItemApplicationHome]: c && o }),
        children: [
            (0, l.jsx)(t, { className: c ? eg.hi : eg.Kk, color: "currentColor" }),
            (0, l.jsx)(u.E, {
                variant: a ?? "body-md/normal",
                color: c || o ? "currentColor" : "text-overlay-light",
                children: n,
            }),
            r ? (0, l.jsx)(f.A, { className: eg.OC, forceUseColorForSparkles: !0, variant: "inverted" }) : null,
        ],
    });
}
function eT(e) {
    let { isApplicationHome: t, textVariant: n } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            t &&
                (0, l.jsx)(u.E, {
                    variant: "body-sm/semibold",
                    className: eI.tier2ApplicationHomeSubheader,
                    children: G.intl.string($.default.ItfIa5),
                }),
            ee.map((e, r) => {
                let { Icon: i, getText: a } = e;
                return (0, l.jsx)(
                    ex,
                    { Icon: i, text: a(), textVariant: n, enablePremiumBrandRefresh: !0, isApplicationHome: t },
                    r,
                );
            }),
        ],
    });
}
function ef(e) {
    let { isApplicationHome: t, enablePremiumBrandRefresh: n, textVariant: r } = e,
        i = t && !n ? ec : eu;
    return (0, l.jsx)(l.Fragment, {
        children: i.map((e, i) => {
            let { Icon: a, getText: s } = e;
            return (0, l.jsx)(
                ex,
                {
                    Icon: a,
                    text: s(),
                    className: t && !n ? eg.dT : eg.HW,
                    textVariant: r ?? (t && !n ? "body-sm/normal" : void 0),
                    enablePremiumBrandRefresh: n,
                    isApplicationHome: t,
                },
                i,
            );
        }),
    });
}
function ep(e) {
    let { showWumpus: t, ctaButton: n, showYearlyPrice: r, className: i, isGift: a = !1, priceOptions: c } = e,
        u = (0, o.bG)([E.A], () => E.A.getPremiumTypeSubscription()),
        I = (0, o.bG)([h.default], () => h.default.getCurrentUser()),
        x = (0, U.V)(),
        T = x?.subscriptionTrial?.skuId,
        f = !!u?.hasActiveTrial,
        p = f ? I?.premiumType : null,
        A = null != T || f,
        R = (0, k.Lj)(p, T);
    return (0, l.jsxs)("div", {
        className: s()(eg.Vd, eg.Nr, i, { [eg.vt]: !a && A, [eg.lr]: !a && A }),
        children: [
            !a &&
                null != R &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(k.e4, { text: R, className: eg.LW, colorOptions: k.at.PREMIUM_TIER_0_WHITE_FILL }),
                        (0, l.jsx)("div", { className: eg.o4 }),
                    ],
                }),
            t
                ? (0, l.jsx)("div", {
                      className: eg.wp,
                      children: (0, l.jsx)(m._, {
                          src: "/assets/dc589b1488adf4e7.svg",
                          alt: G.intl.string(G.t["02VBaY"]),
                          mediaLayoutType: ed.d.RESPONSIVE,
                          width: 270,
                          height: 242,
                          zoomable: !1,
                          imageClassName: eg.Fm,
                      }),
                  })
                : null,
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(d.A, { children: (0, l.jsx)(g.H, { children: G.intl.string(G.t["t9uG/o"]) }) }),
                            (0, l.jsx)(P.A, { className: s()(eg.DD, eg.ZD) }),
                            (0, l.jsx)(em.A, {
                                isGift: a,
                                premiumTier: X.PremiumTypes.TIER_0,
                                offerType: X.Vk.PREMIUM_TRIAL,
                                offerTierMatchesCard: T === X.pe.TIER_0,
                                showYearlyPrice: r,
                                priceOptions: c,
                                headingVariant: "heading-sm/medium",
                                headingColor: "text-overlay-light",
                            }),
                        ],
                    }),
                    (0, l.jsx)("div", { children: (0, l.jsx)(ef, {}) }),
                ],
            }),
            a || T !== X.pe.TIER_0 ? null : (0, l.jsx)(O.Wy, { tier: X.PremiumTypes.TIER_0 }),
            n,
        ],
    });
}
var eh =
    (((r = {})[(r.DEFAULT = 0)] = "DEFAULT"),
    (r[(r.BOOSTING = 1)] = "BOOSTING"),
    (r[(r.FRACTIONAL_PREMIUM = 2)] = "FRACTIONAL_PREMIUM"),
    (r[(r.APPLICATION_HOME = 3)] = "APPLICATION_HOME"),
    (r[(r.PREMIUM_GROUP_PRIMARY = 4)] = "PREMIUM_GROUP_PRIMARY"),
    (r[(r.PREMIUM_GROUP_MEMBER = 5)] = "PREMIUM_GROUP_MEMBER"),
    r);
function eE(e) {
    let {
            featureSet: t = 0,
            isModal: n = !1,
            isGift: r = !1,
            enablePremiumBrandRefresh: i = !1,
            isApplicationHome: a = !1,
            firstFeatureItemClassName: c,
            textVariant: m,
        } = e,
        d = (0, o.bG)([p.default], () => p.default.locale),
        g = (0, C.b)(),
        I = !i && n && !r && g.length > 0,
        x = 3 === t || (0 === t && i && a),
        T = (function () {
            switch (t) {
                case 3:
                    return ei;
                case 1:
                    return ea;
                case 2:
                    return es;
                case 4:
                    return et;
                case 5:
                    return en;
                default:
                    return eo;
            }
        })();
    return (0, l.jsxs)(l.Fragment, {
        children: [
            x &&
                (0, l.jsx)(u.E, {
                    variant: "body-sm/semibold",
                    className: i ? eI.tier2ApplicationHomeSubheader : eg.RQ,
                    children: G.intl.string(G.t.AozD3Q),
                }),
            T.map((e, n) => {
                let { Icon: r, getText: o } = e;
                return (0, l.jsx)(
                    ex,
                    {
                        Icon: r,
                        text: o(d),
                        className: s()(3 === t ? eg.dT : eg.HW, 0 === n ? c : void 0),
                        textVariant: m ?? (3 === t ? "body-sm/normal" : void 0),
                        isApplicationHome: a,
                        enablePremiumBrandRefresh: i,
                    },
                    n,
                );
            }),
            I && (3 === t || 0 === t) && (0, l.jsx)(H, {}),
        ],
    });
}
function eA(e) {
    let {
            showWumpus: t,
            ctaButton: n,
            showYearlyPrice: r,
            featureSet: i = 0,
            className: a,
            isGift: u = !1,
            isModal: x = !1,
            priceOptions: T,
            showPromotionalGiftBanner: f = !1,
        } = e,
        p = (0, o.bG)([E.A], () => E.A.getPremiumTypeSubscription()),
        P = (0, o.bG)([h.default], () => h.default.getCurrentUser()),
        j = (0, U.V)(),
        v = j?.subscriptionTrial?.skuId,
        N = p?.hasActiveTrial ? P?.premiumType : null,
        y = (0, R.ar)(),
        _ = (0, b.O)(),
        S = (0, R.k5)(),
        C = null != v || null != N ? X.Vk.PREMIUM_TRIAL : null != _ || S ? X.Vk.PREMIUM_DISCOUNT : null,
        w = !u && y,
        D,
        F = D?.getBackgroundImageUrl?.(),
        H = D?.getCardImageUrl?.(),
        V = (0, c.q)((0, I.Ay)()),
        B = V ? k.at.PREMIUM_TIER_2_OLD_GRADIENT_FILL_LIGHT_MODE : k.at.PREMIUM_TIER_2_WHITE_FILL,
        W = (0, k.rm)(S, N, _, j, v),
        Z = w && !V ? eg.on : void 0;
    return (0, l.jsxs)("div", {
        className: s()(eg.Nr, eg.hA, a, { [eg.J5]: w, [eg.lr]: w, [eg.jx]: f, [eg.ud]: f && null != H }),
        children: [
            f && null !== H && (0, l.jsx)("img", { className: eg.Cr, alt: "", src: H }),
            f && null !== F && (0, l.jsx)("img", { className: eg.gx, alt: "", src: F }),
            !u &&
                null != W &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(k.e4, { text: W, className: eg.LW, colorOptions: B }),
                        (0, l.jsx)("div", { className: Z }),
                    ],
                }),
            t
                ? (0, l.jsx)("div", {
                      className: eg.wp,
                      children: (0, l.jsx)(m._, {
                          src: "/assets/e958f5c07cd6f090.svg",
                          alt: G.intl.string(G.t.XP8vWR),
                          mediaLayoutType: ed.d.RESPONSIVE,
                          width: 270,
                          height: 242,
                          zoomable: !1,
                          imageClassName: eg.Fm,
                      }),
                  })
                : null,
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(d.A, { children: (0, l.jsx)(g.H, { children: G.intl.string(G.t.lG6a5x) }) }),
                            (0, l.jsx)(A.A, { className: s()(eg.DD, eg.$l) }),
                            (0, l.jsx)(em.A, {
                                isGift: u,
                                premiumTier: X.PremiumTypes.TIER_2,
                                offerType: C,
                                offerTierMatchesCard: v === X.pe.TIER_2 || (0, L.U9)(_, X.pe.TIER_2),
                                showYearlyPrice: r,
                                priceOptions: T,
                                headingVariant: "heading-sm/medium",
                                headingColor: "text-overlay-light",
                            }),
                        ],
                    }),
                    (0, l.jsx)("div", { children: (0, l.jsx)(eE, { featureSet: i, isModal: x, isGift: u }) }),
                ],
            }),
            u || (v !== X.pe.TIER_2 && null == _) ? null : (0, l.jsx)(O.Wy, { tier: X.PremiumTypes.TIER_2 }),
            n,
            f && (0, l.jsx)(M, {}),
        ],
    });
}
function eP(e) {
    return (t) => {
        null != e && ("function" == typeof e ? e(t) : e.hasOwnProperty("current") && (e.current = t));
    };
}
function eR(e) {
    let { innerRef: t, className: n, tier0CTAButton: r, tier2CTAButton: i } = e,
        { analyticsLocations: a } = (0, T.Ay)(x.A.PREMIUM_MARKETING_TIER_CARD),
        o = eP(t);
    return (0, l.jsx)(T.f5, {
        value: a,
        children: (0, l.jsxs)("div", {
            ref: o,
            className: s()(eg.Zo, n),
            children: [
                (0, l.jsx)(ep, { showWumpus: !0, ctaButton: r }),
                (0, l.jsx)(eA, { showWumpus: !0, ctaButton: i }),
            ],
        }),
    });
}
