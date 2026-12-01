(n.d(t, { A0: () => eU, Tb: () => eT, Ay: () => ey }), n(321073));
var a,
    s,
    i = n(477900),
    r = n(582128),
    l = n(492462),
    d = n(696292),
    c = n(855986),
    o = n(403581),
    u = n(192308),
    m = n(793574),
    b = n(688810),
    p = n(793943),
    f = n(169099),
    h = n(28863),
    g = n(713271),
    N = n(506988),
    E = n(590202),
    x = n(332560),
    A = n(62234),
    R = n(324061),
    _ = n(211824),
    v = n(464066),
    O = n(792996),
    P = n(724052);
let I = N.uF.NITRO_HOME_PERK_CARD;
function M() {
    (0, x.iM)({ content: I, questContentCTA: E.Cy.LEARN_MORE });
}
function C(e, t) {
    return (0, i.jsx)(h.Anchor, { href: _.j, onClick: M, children: e }, t);
}
var T = n(362280),
    U = n(325499),
    j = n(778705),
    y = n(914313),
    S = n(216934),
    L = n(462463),
    k = n(780964),
    B = n(166403),
    G = n(676279),
    V = n(975571),
    D = n(448645);
let w = (0, n(945810).mj)({
    name: "2026-07-premium-group-expansion-announcement",
    kind: "user",
    defaultConfig: !1,
    variations: { 0: !1, 1: !0 },
});
var Y = n(920050),
    H = n(580630),
    X = n(935399),
    F = n(73825),
    W = n(97352),
    z = n(682901),
    K = n(88001),
    q = n(852218),
    $ = n(52530),
    J = n(261995),
    Z = n(88210),
    Q = n(398523),
    ee = n(881373),
    et = n(116420),
    en = n(50949),
    ea = n(503698),
    es = n.n(ea),
    ei = n(915945),
    er = n(830370);
function el(e) {
    let { className: t, ref: n } = e,
        a = r.useRef(null);
    return (
        r.useImperativeHandle(n, () => ({
            play: () => {
                a.current?.play();
            },
            pause: () => a.current?.pause(),
        })),
        (0, i.jsx)("div", {
            className: es()(t, er.k),
            children: (0, i.jsx)(ei.C, { ref: a, autoplay: !1, stateMachine: "State Machine 1", fit: "contain" }),
        })
    );
}
el.displayName = "PremiumRewardsBentoBoxAsset";
var ed = n(728666),
    ec = n(886205),
    eo = n(817695),
    eu = n(612413);
(n(92737), n(675772));
var em = n(652215),
    eb = n(221596),
    ep = n(107540),
    ef = n(707328),
    eh = n(30838),
    eg = n(952645),
    eN = n(653684),
    eE = n(40694),
    ex = n(873909),
    eA = n(336506),
    eR = n(505051),
    e_ = n(817577);
let ev = "/assets/035ad0fba4997f3f.svg";
var eO = n(112992),
    eP = n(45116),
    eI = n(679502),
    eM = n(576765),
    eC = n(88433),
    eT = (((a = {}).CONTAINED = "contained"), (a.OVERLAY = "overlay"), a),
    eU = (((s = {}).SMALL = "small"), (s.MEDIUM = "medium"), (s.LARGE = "large"), s);
let ej = new Set([
        g.N.MACARON,
        g.N.YOUTUBE,
        g.N.XBOX_PARTNER_PASS,
        g.N.CODE_BLURPLE,
        g.N.THREE_P_PROMOTIONS,
        g.N.VOICEMOD,
    ]),
    ey = function () {
        let e,
            t,
            a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { analyticsLocations: s } = (0, b.Ay)(m.A.PREMIUM_MARKETING_BENTO_BOX),
            h = (0, L.A)({ analyticsLocations: s }),
            N = (0, L.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
            M = (0, r.useCallback)(() => {
                (0, T.A)(em.BVt.NITRO_HOME, { search: (0, l.As)({ perk: Y.XBOX_PREMIUM_PERK_CARD_ID }) });
            }, []),
            ea = (0, r.useCallback)(() => {
                (0, j.A)({
                    subscriptionTier: z.pe.TIER_2,
                    initialPlanId: z.gD.PREMIUM_GROUP_MONTH,
                    analyticsLocations: s,
                });
            }, [s]),
            es = (0, G.TM)(),
            ei = V.A.getArticleURL(em.MVz.REFERRAL_PROGRAM),
            { shouldShowBonusOrbsUX: er, multiplier: eT } = (0, y.lk)(eb.rE.NITRO_HOME_MARKETING),
            eU = r.useRef(null),
            ey = (0, U.b)("bento_box"),
            eS = (function () {
                let { enabled: e } = Q.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" }),
                    t = (0, ee.YS)({ location: "useRecurring3PModalEligiblePartnerIds" }).functionalityEnabled,
                    { enabled: n } = et.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" });
                return r.useMemo(() => {
                    let a = { [q.XY]: t, [q.KS]: e, [q.uV]: n };
                    return q.mY.filter((e) => a[e]);
                }, [e, t, n, void 0]);
            })().filter((e) => e !== q.uV),
            eL = {
                premiumGroup: { thumbnail: e_, assetUrl: e_ },
                serverProfiles: {
                    thumbnail: "/assets/27e5bfe55cd9ceac.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/f1e3305670fdd4713b5a31d3f844cf0ab2bd08c0add76b161c5cf0f5c2b27d9a.mov"
                        : "https://cdn.discordapp.com/assets/content/bd43688bb3e038704c4a124b520957c0af30bcea24ac2df7d4c06691fbe76b5e.webm",
                },
                customThemes: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/707aa6cdb55e6cb15a47fb11adf8f2831a7ca23f014da397c787c6c1ed7ea0e0.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/90d41f94afc7207e0d3e296fbd8eff69f112a94b9efd6135d2e301b366361925.mov"
                        : "https://cdn.discordapp.com/assets/content/8a21690e2b300651e204b29a14f95c8b3252f2f11cf76ac79d1531518ec651c9.webm",
                },
                displayNameStyles: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/2d403069b04f11e075362fc304c28dc72d50497780c0de07c63f894a7bc68332.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/dac5f465955829a1fd9f74536e3849492486391cbe0a27668155148cb7d06203.mov"
                        : "https://cdn.discordapp.com/assets/content/49f36bae4adf729fd7fef602c1abc8b1ce163f72edee89a64ad44970f5fff986.webm",
                },
                referralProgram: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/e3b0f0782ffec7a02f1b140b3009e64b2dd22cdf5ca953f68df710eb3197d463.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/a398a9875f05c78acf38dd98c409743b486ef5ea2e661010b44ad520045ed024.mov"
                        : "https://cdn.discordapp.com/assets/content/348fa0213a61e70aa3573892b13f8825028a59ecd50dad952df05aef1f0f20f9.webm",
                },
                showYourStyle: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/b1476d645dd5e91c5ce647dcaa93964348a69e91306f74d19384330afd07ad94.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/333ea4938ac5110b4e44a57fc47c07c7c27a9bae142dd35c13758e80c340e0db.mov"
                        : "https://cdn.discordapp.com/assets/content/e7d9b53851e0284950b6f412687855eab36053ea225fb42c852dfc52d58e7da3.webm",
                },
                yourSpace: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/14a4e932f2091109eafab5febe77a0adb77ed2e811abdd59bd28c8b8ba0d50e8.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/ed51f5617416904b6f770042a2a4ed397324c8690946c73a919dd383f6b1dcab.mov"
                        : "https://cdn.discordapp.com/assets/content/f1a6a6b7512e50f319f8749704e31d40eb06d028c854d9fb86ba89ae05cc907d.webm",
                },
                emojis: {
                    thumbnail: eM.A,
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/3f5085611f7c0ed8a1dde79c4c7f4842cd12734a4f6f7cefe043ae166257c039.mov"
                        : eC.A,
                },
                noLimits: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/4d379ffac2c0b98c7b2e790c9800a35916cea7915569758b57b3d1f7f9b91682.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/a39efd6ebd57352a7cf6887285f4e13988cef7068f17d31bd4839fcbd54189e4.mov"
                        : "https://cdn.discordapp.com/assets/content/2951de28d84d4fcba8b5c4db54b094b98dca5bfb168d77d356e9896708768a5f.webm",
                },
                orbMultiplier: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/de126b095fb3d2353650e750d46c54b7156297482f9205ca1645a45fb0082169.png",
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/a3d8a5ad88850f5dbfb86dcff1844ef525771e03d2e6bf64328980a361538f05.mov"
                        : "https://cdn.discordapp.com/assets/content/1950d090a67ef578499d21526718bbbbc01d5799318f64435930ecef3e524241.webm",
                },
                threePPromotions: { thumbnail: ey ? (0, i.jsx)(el, { ref: eU }) : ev, assetUrl: ey ? void 0 : ev },
                youtube: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/67348bc7420d5ab8029fb93d7d514fcdbd39b9273c238123bb1ea90b656bfe13.webp",
                },
                xboxPartnerPass: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/6e51a46eb536e6422319f2ec4f49dc97b707b6df317f9cc144c0d2b1f4244ad0.png",
                },
            },
            ek = (function (e) {
                let { location: t } = e;
                return w.useConfig({ location: t });
            })({ location: "bento_box" }),
            eB =
                null ==
                (e = (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                        t = (0, D.mH)(z.pe.TIER_2),
                        { plan: n, isFetchingPlan: a } = (0, c.cf)([W.A], () => ({
                            plan: W.A.get(z.gD.PREMIUM_GROUP_MONTH),
                            isFetchingPlan: W.A.isFetchingForSKU(t),
                        }));
                    if (
                        ((0, X.Ay)(() => {
                            e || null != n || a || (0, F.ur)(t);
                        }),
                        e || null == n)
                    )
                        return null;
                    try {
                        return (0, D.JM)(z.gD.PREMIUM_GROUP_MONTH, !1, !1, void 0, !1);
                    } catch {
                        return null;
                    }
                })(!ek))
                    ? null
                    : (0, H.$g)(Math.round(e.amount / 6), e.currency),
            eG = (0, c.bG)([B.A], () => B.A.getPremiumTypeSubscription()),
            eV = null != eG && (0, D.Nc)(eG),
            eD = (0, J.uq)({ location: "bento_box" }),
            ew = (0, $.qN)("bento_box"),
            eY =
                ((t = (0, R.A)("bento_box")),
                r.useMemo(
                    () =>
                        t
                            ? {
                                  name: g.N.HEXAGON_CAMPAIGN,
                                  title: O.intl.string(v.default["fShp/D"]),
                                  description: (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          O.intl.string(v.default["8yWAvp"]),
                                          " ",
                                          O.intl.format(v.default.y2YmJv, {
                                              nonPremiumEndDate: _.Fg,
                                              premiumEndDate: _.zv,
                                              learnMoreHook: C,
                                          }),
                                      ],
                                  }),
                                  previewImage: (0, i.jsx)("div", {
                                      className: P.U,
                                      children: (0, i.jsx)(f.r, { alt: "", ariaHidden: !0, width: 320 }),
                                  }),
                                  actions: [
                                      {
                                          variant: "secondary",
                                          text: O.intl.string(O.t.uw9zI7),
                                          onClick: function () {
                                              ((0, x.iM)({ content: I, questContentCTA: E.Cy.OPEN_AD_PERK_MODAL }),
                                                  (0, A.v6)());
                                          },
                                      },
                                  ],
                              }
                            : null,
                    [t],
                )),
            eH = {
                [g.N.MACARON]: null != eD ? eD : void 0,
                [g.N.CODE_BLURPLE]: null != ew ? ew : void 0,
                [g.N.HEXAGON_CAMPAIGN]: null != eY ? eY : void 0,
                [g.N.SERVER_PROFILES]: {
                    name: g.N.SERVER_PROFILES,
                    title: O.intl.string(O.t.I9TYMg),
                    description: O.intl.string(O.t.HMSHeH),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    onClick: h,
                    previewImage: eL.serverProfiles.thumbnail,
                    videoUrl: eL.serverProfiles.assetUrl,
                },
                [g.N.REFERRAL_PROGRAM]: {
                    name: g.N.REFERRAL_PROGRAM,
                    title: O.intl.string(O.t.tPY4o9),
                    description: O.intl.format(O.t.jRPQUH, { learnMoreLink: ei }),
                    previewImage: eL.referralProgram.thumbnail,
                    videoUrl: eL.referralProgram.assetUrl,
                },
                [g.N.CUSTOM_THEMES]: {
                    name: g.N.CUSTOM_THEMES,
                    title: O.intl.string(eE.default.XokIHM),
                    description: O.intl.string(eE.default["7esQMC"]),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    previewImage: eL.customThemes.thumbnail,
                    onClick: () => {
                        (0, p.nf)(p.HP.CUSTOM_THEME);
                    },
                    videoUrl: eL.customThemes.assetUrl,
                },
                [g.N.DISPLAY_NAME_STYLES]: {
                    name: g.N.DISPLAY_NAME_STYLES,
                    title: O.intl.string(ex.default.ABtBDQ),
                    description: O.intl.string(ex.default.MFNXZh),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    previewImage: eL.displayNameStyles.thumbnail,
                    onClick: N,
                    videoUrl: eL.displayNameStyles.assetUrl,
                },
                [g.N.PREMIUM_GROUP]: {
                    name: g.N.PREMIUM_GROUP,
                    title: O.intl.formatToPlainString(ef.default.VFEDDB, { premiumGroupProductName: (0, K.DP)() }),
                    description:
                        ek && null != eB
                            ? O.intl.formatToPlainString(ef.default.vmvhN5, { pricePerPerson: eB, totalMember: 5 })
                            : O.intl.formatToPlainString(ef.default.WudmR3, {
                                  totalSeats: 6,
                                  premiumGroupProductName: (0, K.DP)(),
                              }),
                    previewImage: eL.premiumGroup.thumbnail,
                    videoUrl: eL.premiumGroup.assetUrl,
                    actions: [
                        {
                            variant: "primary",
                            text: O.intl.formatToPlainString(ef.default.LwdrNi, {
                                premiumGroupProductName: (0, K.DP)(),
                            }),
                            onClick: ea,
                            icon: o.NitroWheelIcon,
                            iconPosition: "start",
                            disabled: eV,
                        },
                        {
                            variant: "secondary",
                            text: O.intl.string(O.t.hvVgAZ),
                            onClick: () => {
                                (0, u.mM)(async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(499709),
                                        n.e(403370),
                                        n.e(569595),
                                    ]).then(n.bind(n, 526710));
                                    return (t) => (0, i.jsx)(e, { ...t });
                                });
                            },
                        },
                    ],
                    badgeText: O.intl.string(O.t.oW0eUd).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                },
                [g.N.SHOW_YOUR_STYLE]: {
                    name: g.N.SHOW_YOUR_STYLE,
                    title: O.intl.string(O.t.Ij3Zmv),
                    description: O.intl.string(O.t.UsOUxY),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    previewImage: eL.showYourStyle.thumbnail,
                    onClick: h,
                    videoUrl: eL.showYourStyle.assetUrl,
                },
                [g.N.YOUR_SPACE]: {
                    name: g.N.YOUR_SPACE,
                    title: O.intl.string(O.t.Wme3nX),
                    description: O.intl.string(O.t["/aAIqV"]),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    previewImage: eL.yourSpace.thumbnail,
                    onClick: function () {
                        {
                            let { openUserSettings: e } = n(766075);
                            e(k.X.APPEARANCE_THEME_CATEGORY, { analyticsLocations: s });
                        }
                    },
                    videoUrl: eL.yourSpace.assetUrl,
                },
                [g.N.EMOJIS]: {
                    name: g.N.EMOJIS,
                    title: O.intl.string(O.t.zY5PPb),
                    description: O.intl.string(O.t.R5Xag2),
                    previewImage: eL.emojis.thumbnail,
                    videoUrl: eL.emojis.assetUrl,
                },
                [g.N.NO_LIMITS]: {
                    name: g.N.NO_LIMITS,
                    title: O.intl.string(O.t["6b3ydG"]),
                    description: O.intl.string(O.t["Y+IJyg"]),
                    previewImage: eL.noLimits.thumbnail,
                    videoUrl: eL.noLimits.assetUrl,
                },
                [g.N.THREE_P_PROMOTIONS]: {
                    name: g.N.THREE_P_PROMOTIONS,
                    title: ey ? O.intl.string(O.t.E4U4SS) : O.intl.string(ep.default.OlObRa),
                    description: ey ? O.intl.string(O.t["B4uSy/"]) : O.intl.string(ep.default["8Gl8gP"]),
                    descriptionCta: ey ? O.intl.string(O.t.RzWDqY) : O.intl.string(ep.default.HINTfJ),
                    previewImage: eL[g.N.THREE_P_PROMOTIONS].thumbnail,
                    videoUrl: eL[g.N.THREE_P_PROMOTIONS].assetUrl,
                    onClick: () =>
                        (0, Z.P)({
                            analyticsLocations: s,
                            partnerIds: eS,
                            isLocked: !0,
                            showXboxCard: ey,
                            title: ey ? O.intl.string(O.t.NG1e6l) : O.intl.string(O.t["7ioAjs"]),
                            subtitle: ey
                                ? O.intl.format(eA.default.zS4GBR, {
                                      termsLink: V.A.getArticleURL(em.MVz.NITRO_2_POINT_0),
                                  })
                                : O.intl.format(O.t.LOYRxB, {
                                      helpCenterLink: V.A.getArticleURL(em.MVz.RECURRING_PROMOTION),
                                  }),
                        }),
                    badgeText: ey ? void 0 : O.intl.string(O.t.y2b7CA).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                    mediaRef: ey ? eU : void 0,
                },
                [g.N.ORB_MULTIPLIER]: {
                    name: g.N.ORB_MULTIPLIER,
                    title: O.intl.string(O.t.Csf5Ol),
                    description: O.intl.format(O.t["G5k+lZ"], { bonusOrbMultiplier: eT }),
                    descriptionCta: O.intl.string(O.t.jVcuVY),
                    onClick: () => (0, S.m)({ fromContent: d.u.NITRO_HOME_PERK_CARD }),
                    badgeVariant: "expressive",
                    previewImage: eL[g.N.ORB_MULTIPLIER].thumbnail,
                    videoUrl: eL[g.N.ORB_MULTIPLIER].assetUrl,
                },
                [g.N.YOUTUBE]: {
                    name: g.N.YOUTUBE,
                    caption: (0, i.jsx)("img", { src: eI.A, alt: "YouTube Premium" }),
                    title: O.intl.string(eN.default["BdIVB+"]),
                    description: O.intl.format(eN.default["cCl3+a"], {
                        discountPercentage: 20,
                        months: 6,
                        helpCenterUrl: V.A.getArticleURL(em.MVz.YOUTUBE_PROMOTION),
                    }),
                    previewImage: eL[g.N.YOUTUBE].thumbnail,
                    descriptionCta: O.intl.string(eN.default.VwLXyT),
                    containerClassName: eR.youtubeGradient,
                    onClick: () => (0, en.z)(s),
                },
                [g.N.VOICEMOD]: {
                    name: g.N.VOICEMOD,
                    caption: (0, i.jsx)("img", { src: eP.A, alt: "Voicemod" }),
                    title: O.intl.string(eg.default.pkGxhZ),
                    previewImage:
                        "https://cdn.discordapp.com/assets/content/d64968f84d9c3ff6c2a731f6744e7af9e1beb7bdc9967a49749657dde0b6da45.png",
                    description: O.intl.format(eg.default["4ABTfP"], {
                        termsUrl: V.A.getArticleURL(em.MVz.VOICEMOD_PROMOTION),
                    }),
                    descriptionCta: O.intl.string(eh.default.WMK6Pg),
                    containerClassName: eR.voicemodGradient,
                    onClick: () =>
                        (0, Z.P)({
                            analyticsLocations: s,
                            partnerIds: [q.uV],
                            isLocked: !0,
                            title: O.intl.string(eg.default.AX5oOl),
                            subtitle: O.intl.format(eh.default.B1kOFr, {
                                termsUrl: V.A.getArticleURL(em.MVz.VOICEMOD_PROMOTION),
                            }),
                        }),
                },
                [g.N.XBOX_PARTNER_PASS]: {
                    name: g.N.XBOX_PARTNER_PASS,
                    caption: (0, i.jsx)("img", { src: eO.A, alt: "Xbox Game Pass" }),
                    title: O.intl.string(eA.default.IthhpG),
                    description: O.intl.format(eA.default.NKTF0a, {
                        helpCenterLink: V.A.getArticleURL(em.MVz.NITRO_2_POINT_0),
                    }),
                    previewImage: eL[g.N.XBOX_PARTNER_PASS].thumbnail,
                    containerClassName: eR.xboxGradient,
                    actions: [
                        {
                            variant: "secondary",
                            text: O.intl.string(O.t["2pG5Ga"]),
                            onClick: () =>
                                (0, j.A)({
                                    subscriptionTier: z.pe.TIER_2,
                                    analyticsLocations: s,
                                    onSubscriptionConfirmation: M,
                                }),
                            icon: o.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
            };
        function eX(e) {
            let t = eH[e];
            if (null == t) throw Error(`useBentoBoxes: missing bento config for ${e}`);
            return t;
        }
        let eF = (function (e) {
                let t = (0, ee.YS)({ location: "bento_box" }).functionalityEnabled,
                    n = (0, eu.mh)({ location: "bento_box" }),
                    a = (0, U.b)("bento_box"),
                    { enabled: s } = Q.A.useConfig({ location: "bento_box" }),
                    { enabled: i } = (0, J.vc)({ location: "bento_box" }),
                    { enabled: r } = ec.A.useConfig({ location: "bento_box" }),
                    l = i && r,
                    d = null != (0, $.qN)("bento_box"),
                    c = (0, R.A)("bento_box"),
                    { enabled: o } = et.A.useConfig({ location: "bento_box" }),
                    { enabled: u } = eo.A.useConfig({ location: "bento_box" }),
                    m = (0, ed.O9)(),
                    b = [
                        ...(l ? [g.N.MACARON] : []),
                        ...(n ? [g.N.YOUTUBE] : []),
                        ...(o && u ? [g.N.VOICEMOD] : []),
                        ...(a && (n || l) ? [g.N.XBOX_PARTNER_PASS] : []),
                        ...(d ? [g.N.CODE_BLURPLE] : []),
                        ...(t || s ? [g.N.THREE_P_PROMOTIONS] : []),
                        ...(e ? [g.N.ORB_MULTIPLIER] : []),
                        ...(m ? [g.N.PREMIUM_GROUP] : []),
                        g.N.DISPLAY_NAME_STYLES,
                        g.N.CUSTOM_THEMES,
                        g.N.SERVER_PROFILES,
                        g.N.REFERRAL_PROGRAM,
                    ];
                return (c && b.splice(1, 0, g.N.HEXAGON_CAMPAIGN), b);
            })(er),
            eW = [],
            ez = eF.filter((e) => ej.has(e)).length >= 3,
            eK = a ? null : eF[0];
        null != eK && eW.push([eX(eK)]);
        let eq = eF.slice(+!a, a ? 2 : 3);
        1 === eq.length ? eW.push([eX(eq[0])]) : 2 === eq.length && eW.push([eX(eq[0]), eX(eq[1])]);
        let e$ = ez ? eF.slice(a ? 2 : 3, a ? 4 : 5) : [];
        return (
            1 === e$.length ? eW.push([eX(e$[0])]) : 2 === e$.length && eW.push([eX(e$[0]), eX(e$[1])]),
            {
                whatsNewBoxes: [...eW],
                bestOfBoxes: [[eX(g.N.SHOW_YOUR_STYLE)], [eX(g.N.YOUR_SPACE)], [eX(g.N.EMOJIS), eX(g.N.NO_LIMITS)]],
            }
        );
    };
