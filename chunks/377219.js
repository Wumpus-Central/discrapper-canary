(n.d(t, { A0: () => eT, Tb: () => eM, Ay: () => ej }), n(321073));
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
    f = n(793943),
    p = n(169099),
    h = n(28863),
    g = n(713271),
    N = n(506988),
    E = n(590202),
    x = n(332560),
    A = n(62234),
    R = n(324061),
    _ = n(211824),
    O = n(464066),
    v = n(792996),
    P = n(724052);
let I = N.uF.NITRO_HOME_PERK_CARD;
function C() {
    (0, x.iM)({ content: I, questContentCTA: E.Cy.LEARN_MORE });
}
function M(e, t) {
    return (0, i.jsx)(h.Anchor, { href: _.j, onClick: C, children: e }, t);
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
let Y = (0, n(945810).mj)({
    name: "2026-07-premium-group-expansion-announcement",
    kind: "user",
    defaultConfig: !1,
    variations: { 0: !1, 1: !0 },
});
var w = n(920050),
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
    en = n(652215),
    ea = n(653684),
    es = n(503698),
    ei = n.n(es),
    er = n(915945),
    el = n(830370);
function ed(e) {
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
            className: ei()(t, el.k),
            children: (0, i.jsx)(er.C, { ref: a, autoplay: !1, stateMachine: "State Machine 1", fit: "contain" }),
        })
    );
}
ed.displayName = "PremiumRewardsBentoBoxAsset";
var ec = n(728666),
    eo = n(886205),
    eu = n(817695),
    em = n(612413);
(n(92737), n(675772));
var eb = n(221596),
    ef = n(107540),
    ep = n(707328),
    eh = n(30838),
    eg = n(952645),
    eN = n(40694),
    eE = n(873909),
    ex = n(336506),
    eA = n(505051),
    eR = n(817577);
let e_ = "/assets/035ad0fba4997f3f.svg";
var eO = n(112992),
    ev = n(45116),
    eP = n(679502),
    eI = n(576765),
    eC = n(88433),
    eM = (((a = {}).CONTAINED = "contained"), (a.OVERLAY = "overlay"), a),
    eT = (((s = {}).SMALL = "small"), (s.MEDIUM = "medium"), (s.LARGE = "large"), s);
let eU = new Set([
        g.N.MACARON,
        g.N.YOUTUBE,
        g.N.XBOX_PARTNER_PASS,
        g.N.CODE_BLURPLE,
        g.N.THREE_P_PROMOTIONS,
        g.N.VOICEMOD,
    ]),
    ej = function () {
        let e,
            t,
            a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { analyticsLocations: s } = (0, b.Ay)(m.A.PREMIUM_MARKETING_BENTO_BOX),
            h = (0, L.A)({ analyticsLocations: s }),
            N = (0, L.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
            C = (0, r.useCallback)(() => {
                (0, T.A)(en.BVt.NITRO_HOME, { search: (0, l.As)({ perk: w.XBOX_PREMIUM_PERK_CARD_ID }) });
            }, []),
            es = (0, r.useCallback)(() => {
                (0, j.A)({
                    subscriptionTier: z.pe.TIER_2,
                    initialPlanId: z.gD.PREMIUM_GROUP_MONTH,
                    analyticsLocations: s,
                });
            }, [s]),
            ei = (0, G.TM)(),
            er = V.A.getArticleURL(en.MVz.REFERRAL_PROGRAM),
            { shouldShowBonusOrbsUX: el, multiplier: eM } = (0, y.lk)(eb.rE.NITRO_HOME_MARKETING),
            eT = r.useRef(null),
            ej = (0, U.b)("bento_box"),
            ey = (function () {
                let { enabled: e } = Q.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" }),
                    t = (0, ee.YS)({ location: "useRecurring3PModalEligiblePartnerIds" }).functionalityEnabled,
                    { enabled: n } = et.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" });
                return r.useMemo(() => {
                    let a = { [q.XY]: t, [q.KS]: e, [q.uV]: n };
                    return q.mY.filter((e) => a[e]);
                }, [e, t, n, void 0]);
            })().filter((e) => e !== q.uV),
            eS = {
                premiumGroup: { thumbnail: eR, assetUrl: eR },
                serverProfiles: {
                    thumbnail: "/assets/27e5bfe55cd9ceac.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/f1e3305670fdd4713b5a31d3f844cf0ab2bd08c0add76b161c5cf0f5c2b27d9a.mov"
                        : "https://cdn.discordapp.com/assets/content/bd43688bb3e038704c4a124b520957c0af30bcea24ac2df7d4c06691fbe76b5e.webm",
                },
                customThemes: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/707aa6cdb55e6cb15a47fb11adf8f2831a7ca23f014da397c787c6c1ed7ea0e0.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/90d41f94afc7207e0d3e296fbd8eff69f112a94b9efd6135d2e301b366361925.mov"
                        : "https://cdn.discordapp.com/assets/content/8a21690e2b300651e204b29a14f95c8b3252f2f11cf76ac79d1531518ec651c9.webm",
                },
                displayNameStyles: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/2d403069b04f11e075362fc304c28dc72d50497780c0de07c63f894a7bc68332.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/dac5f465955829a1fd9f74536e3849492486391cbe0a27668155148cb7d06203.mov"
                        : "https://cdn.discordapp.com/assets/content/49f36bae4adf729fd7fef602c1abc8b1ce163f72edee89a64ad44970f5fff986.webm",
                },
                referralProgram: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/e3b0f0782ffec7a02f1b140b3009e64b2dd22cdf5ca953f68df710eb3197d463.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/a398a9875f05c78acf38dd98c409743b486ef5ea2e661010b44ad520045ed024.mov"
                        : "https://cdn.discordapp.com/assets/content/348fa0213a61e70aa3573892b13f8825028a59ecd50dad952df05aef1f0f20f9.webm",
                },
                showYourStyle: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/b1476d645dd5e91c5ce647dcaa93964348a69e91306f74d19384330afd07ad94.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/333ea4938ac5110b4e44a57fc47c07c7c27a9bae142dd35c13758e80c340e0db.mov"
                        : "https://cdn.discordapp.com/assets/content/e7d9b53851e0284950b6f412687855eab36053ea225fb42c852dfc52d58e7da3.webm",
                },
                yourSpace: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/14a4e932f2091109eafab5febe77a0adb77ed2e811abdd59bd28c8b8ba0d50e8.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/ed51f5617416904b6f770042a2a4ed397324c8690946c73a919dd383f6b1dcab.mov"
                        : "https://cdn.discordapp.com/assets/content/f1a6a6b7512e50f319f8749704e31d40eb06d028c854d9fb86ba89ae05cc907d.webm",
                },
                emojis: {
                    thumbnail: eI.A,
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/3f5085611f7c0ed8a1dde79c4c7f4842cd12734a4f6f7cefe043ae166257c039.mov"
                        : eC.A,
                },
                noLimits: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/4d379ffac2c0b98c7b2e790c9800a35916cea7915569758b57b3d1f7f9b91682.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/a39efd6ebd57352a7cf6887285f4e13988cef7068f17d31bd4839fcbd54189e4.mov"
                        : "https://cdn.discordapp.com/assets/content/2951de28d84d4fcba8b5c4db54b094b98dca5bfb168d77d356e9896708768a5f.webm",
                },
                orbMultiplier: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/de126b095fb3d2353650e750d46c54b7156297482f9205ca1645a45fb0082169.png",
                    assetUrl: ei
                        ? "https://cdn.discordapp.com/assets/content/a3d8a5ad88850f5dbfb86dcff1844ef525771e03d2e6bf64328980a361538f05.mov"
                        : "https://cdn.discordapp.com/assets/content/1950d090a67ef578499d21526718bbbbc01d5799318f64435930ecef3e524241.webm",
                },
                threePPromotions: { thumbnail: ej ? (0, i.jsx)(ed, { ref: eT }) : e_, assetUrl: ej ? void 0 : e_ },
                youtube: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/67348bc7420d5ab8029fb93d7d514fcdbd39b9273c238123bb1ea90b656bfe13.webp",
                },
                xboxPartnerPass: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/6e51a46eb536e6422319f2ec4f49dc97b707b6df317f9cc144c0d2b1f4244ad0.png",
                },
            },
            eL = (function (e) {
                let { location: t } = e;
                return Y.useConfig({ location: t });
            })({ location: "bento_box" }),
            ek =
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
                })(!eL))
                    ? null
                    : (0, H.$g)(Math.round(e.amount / 6), e.currency),
            eB = (0, c.bG)([B.A], () => B.A.getPremiumTypeSubscription()),
            eG = null != eB && (0, D.Nc)(eB),
            eV = (0, J.uq)({ location: "bento_box" }),
            eD = (0, $.qN)("bento_box"),
            eY =
                ((t = (0, R.A)("bento_box")),
                r.useMemo(
                    () =>
                        t
                            ? {
                                  name: g.N.HEXAGON_CAMPAIGN,
                                  title: v.intl.string(O.default["fShp/D"]),
                                  description: (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          v.intl.string(O.default["8yWAvp"]),
                                          " ",
                                          v.intl.format(O.default.y2YmJv, {
                                              nonPremiumEndDate: _.Fg,
                                              premiumEndDate: _.zv,
                                              learnMoreHook: M,
                                          }),
                                      ],
                                  }),
                                  previewImage: (0, i.jsx)("div", {
                                      className: P.U,
                                      children: (0, i.jsx)(p.r, { alt: "", ariaHidden: !0, width: 320 }),
                                  }),
                                  actions: [
                                      {
                                          variant: "secondary",
                                          text: v.intl.string(v.t.uw9zI7),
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
            ew = {
                [g.N.MACARON]: null != eV ? eV : void 0,
                [g.N.CODE_BLURPLE]: null != eD ? eD : void 0,
                [g.N.HEXAGON_CAMPAIGN]: null != eY ? eY : void 0,
                [g.N.SERVER_PROFILES]: {
                    name: g.N.SERVER_PROFILES,
                    title: v.intl.string(v.t.I9TYMg),
                    description: v.intl.string(v.t.HMSHeH),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    onClick: h,
                    previewImage: eS.serverProfiles.thumbnail,
                    videoUrl: eS.serverProfiles.assetUrl,
                },
                [g.N.REFERRAL_PROGRAM]: {
                    name: g.N.REFERRAL_PROGRAM,
                    title: v.intl.string(v.t.tPY4o9),
                    description: v.intl.format(v.t.jRPQUH, { learnMoreLink: er }),
                    previewImage: eS.referralProgram.thumbnail,
                    videoUrl: eS.referralProgram.assetUrl,
                },
                [g.N.CUSTOM_THEMES]: {
                    name: g.N.CUSTOM_THEMES,
                    title: v.intl.string(eN.default.XokIHM),
                    description: v.intl.string(eN.default["7esQMC"]),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: eS.customThemes.thumbnail,
                    onClick: () => {
                        (0, f.nf)(f.HP.CUSTOM_THEME);
                    },
                    videoUrl: eS.customThemes.assetUrl,
                },
                [g.N.DISPLAY_NAME_STYLES]: {
                    name: g.N.DISPLAY_NAME_STYLES,
                    title: v.intl.string(eE.default.ABtBDQ),
                    description: v.intl.string(eE.default.MFNXZh),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: eS.displayNameStyles.thumbnail,
                    onClick: N,
                    videoUrl: eS.displayNameStyles.assetUrl,
                },
                [g.N.PREMIUM_GROUP]: {
                    name: g.N.PREMIUM_GROUP,
                    title: v.intl.formatToPlainString(ep.default.VFEDDB, { premiumGroupProductName: (0, K.DP)() }),
                    description:
                        eL && null != ek
                            ? v.intl.formatToPlainString(ep.default.vmvhN5, { pricePerPerson: ek, totalMember: 5 })
                            : v.intl.formatToPlainString(ep.default.WudmR3, {
                                  totalSeats: 6,
                                  premiumGroupProductName: (0, K.DP)(),
                              }),
                    previewImage: eS.premiumGroup.thumbnail,
                    videoUrl: eS.premiumGroup.assetUrl,
                    actions: [
                        {
                            variant: "primary",
                            text: v.intl.formatToPlainString(ep.default.LwdrNi, {
                                premiumGroupProductName: (0, K.DP)(),
                            }),
                            onClick: es,
                            icon: o.NitroWheelIcon,
                            iconPosition: "start",
                            disabled: eG,
                        },
                        {
                            variant: "secondary",
                            text: v.intl.string(v.t.hvVgAZ),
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
                    badgeText: v.intl.string(v.t.oW0eUd).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                },
                [g.N.SHOW_YOUR_STYLE]: {
                    name: g.N.SHOW_YOUR_STYLE,
                    title: v.intl.string(v.t.Ij3Zmv),
                    description: v.intl.string(v.t.UsOUxY),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: eS.showYourStyle.thumbnail,
                    onClick: h,
                    videoUrl: eS.showYourStyle.assetUrl,
                },
                [g.N.YOUR_SPACE]: {
                    name: g.N.YOUR_SPACE,
                    title: v.intl.string(v.t.Wme3nX),
                    description: v.intl.string(v.t["/aAIqV"]),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: eS.yourSpace.thumbnail,
                    onClick: function () {
                        {
                            let { openUserSettings: e } = n(766075);
                            e(k.X.APPEARANCE_THEME_CATEGORY, { analyticsLocations: s });
                        }
                    },
                    videoUrl: eS.yourSpace.assetUrl,
                },
                [g.N.EMOJIS]: {
                    name: g.N.EMOJIS,
                    title: v.intl.string(v.t.zY5PPb),
                    description: v.intl.string(v.t.R5Xag2),
                    previewImage: eS.emojis.thumbnail,
                    videoUrl: eS.emojis.assetUrl,
                },
                [g.N.NO_LIMITS]: {
                    name: g.N.NO_LIMITS,
                    title: v.intl.string(v.t["6b3ydG"]),
                    description: v.intl.string(v.t["Y+IJyg"]),
                    previewImage: eS.noLimits.thumbnail,
                    videoUrl: eS.noLimits.assetUrl,
                },
                [g.N.THREE_P_PROMOTIONS]: {
                    name: g.N.THREE_P_PROMOTIONS,
                    title: ej ? v.intl.string(v.t.E4U4SS) : v.intl.string(ef.default.OlObRa),
                    description: ej ? v.intl.string(v.t["B4uSy/"]) : v.intl.string(ef.default["8Gl8gP"]),
                    descriptionCta: ej ? v.intl.string(v.t.RzWDqY) : v.intl.string(ef.default.HINTfJ),
                    previewImage: eS[g.N.THREE_P_PROMOTIONS].thumbnail,
                    videoUrl: eS[g.N.THREE_P_PROMOTIONS].assetUrl,
                    onClick: () =>
                        (0, Z.P)({
                            analyticsLocations: s,
                            partnerIds: ey,
                            isLocked: !0,
                            showXboxCard: ej,
                            title: ej ? v.intl.string(v.t.NG1e6l) : v.intl.string(v.t["7ioAjs"]),
                            subtitle: ej
                                ? v.intl.format(ex.default.zS4GBR, {
                                      termsLink: V.A.getArticleURL(en.MVz.NITRO_2_POINT_0),
                                  })
                                : v.intl.format(v.t.LOYRxB, {
                                      helpCenterLink: V.A.getArticleURL(en.MVz.RECURRING_PROMOTION),
                                  }),
                        }),
                    badgeText: ej ? void 0 : v.intl.string(v.t.y2b7CA).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                    mediaRef: ej ? eT : void 0,
                },
                [g.N.ORB_MULTIPLIER]: {
                    name: g.N.ORB_MULTIPLIER,
                    title: v.intl.string(v.t.Csf5Ol),
                    description: v.intl.format(v.t["G5k+lZ"], { bonusOrbMultiplier: eM }),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    onClick: () => (0, S.m)({ fromContent: d.u.NITRO_HOME_PERK_CARD }),
                    badgeVariant: "expressive",
                    previewImage: eS[g.N.ORB_MULTIPLIER].thumbnail,
                    videoUrl: eS[g.N.ORB_MULTIPLIER].assetUrl,
                },
                [g.N.YOUTUBE]: {
                    name: g.N.YOUTUBE,
                    caption: (0, i.jsx)("img", { src: eP.A, alt: "YouTube Premium" }),
                    title: v.intl.string(ea.default["BdIVB+"]),
                    description: v.intl.format(ea.default["cCl3+a"], {
                        discountPercentage: 20,
                        months: 6,
                        helpCenterUrl: V.A.getArticleURL(en.MVz.YOUTUBE_PROMOTION),
                    }),
                    previewImage: eS[g.N.YOUTUBE].thumbnail,
                    descriptionCta: v.intl.string(ea.default.VwLXyT),
                    containerClassName: eA.youtubeGradient,
                    onClick: () => {
                        (0, Z.P)({
                            analyticsLocations: s,
                            partnerIds: [q.NC],
                            isLocked: !0,
                            title: v.intl.string(ea.default.TDZUui),
                            subtitle: v.intl.format(ea.default.dueYf1, {
                                helpCenterUrl: V.A.getArticleURL(en.MVz.YOUTUBE_PROMOTION),
                            }),
                        });
                    },
                },
                [g.N.VOICEMOD]: {
                    name: g.N.VOICEMOD,
                    caption: (0, i.jsx)("img", { src: ev.A, alt: "Voicemod" }),
                    title: v.intl.string(eg.default.pkGxhZ),
                    previewImage:
                        "https://cdn.discordapp.com/assets/content/d64968f84d9c3ff6c2a731f6744e7af9e1beb7bdc9967a49749657dde0b6da45.png",
                    description: v.intl.format(eg.default["4ABTfP"], {
                        termsUrl: V.A.getArticleURL(en.MVz.VOICEMOD_PROMOTION),
                    }),
                    descriptionCta: v.intl.string(eh.default.WMK6Pg),
                    containerClassName: eA.voicemodGradient,
                    onClick: () =>
                        (0, Z.P)({
                            analyticsLocations: s,
                            partnerIds: [q.uV],
                            isLocked: !0,
                            title: v.intl.string(eg.default.AX5oOl),
                            subtitle: v.intl.format(eh.default.B1kOFr, {
                                termsUrl: V.A.getArticleURL(en.MVz.VOICEMOD_PROMOTION),
                            }),
                        }),
                },
                [g.N.XBOX_PARTNER_PASS]: {
                    name: g.N.XBOX_PARTNER_PASS,
                    caption: (0, i.jsx)("img", { src: eO.A, alt: "Xbox Game Pass" }),
                    title: v.intl.string(ex.default.IthhpG),
                    description: v.intl.format(ex.default.NKTF0a, {
                        helpCenterLink: V.A.getArticleURL(en.MVz.NITRO_2_POINT_0),
                    }),
                    previewImage: eS[g.N.XBOX_PARTNER_PASS].thumbnail,
                    containerClassName: eA.xboxGradient,
                    actions: [
                        {
                            variant: "secondary",
                            text: v.intl.string(v.t["2pG5Ga"]),
                            onClick: () =>
                                (0, j.A)({
                                    subscriptionTier: z.pe.TIER_2,
                                    analyticsLocations: s,
                                    onSubscriptionConfirmation: C,
                                }),
                            icon: o.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
            };
        function eH(e) {
            let t = ew[e];
            if (null == t) throw Error(`useBentoBoxes: missing bento config for ${e}`);
            return t;
        }
        let eX = (function (e) {
                let t = (0, ee.YS)({ location: "bento_box" }).functionalityEnabled,
                    n = (0, em.m)({ location: "bento_box" }),
                    a = (0, U.b)("bento_box"),
                    { enabled: s } = Q.A.useConfig({ location: "bento_box" }),
                    { enabled: i } = (0, J.vc)({ location: "bento_box" }),
                    { enabled: r } = eo.A.useConfig({ location: "bento_box" }),
                    l = i && r,
                    d = null != (0, $.qN)("bento_box"),
                    c = (0, R.A)("bento_box"),
                    { enabled: o } = et.A.useConfig({ location: "bento_box" }),
                    { enabled: u } = eu.A.useConfig({ location: "bento_box" }),
                    m = (0, ec.O9)(),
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
            })(el),
            eF = [],
            eW = eX.filter((e) => eU.has(e)).length >= 3,
            ez = a ? null : eX[0];
        null != ez && eF.push([eH(ez)]);
        let eK = eX.slice(+!a, a ? 2 : 3);
        1 === eK.length ? eF.push([eH(eK[0])]) : 2 === eK.length && eF.push([eH(eK[0]), eH(eK[1])]);
        let eq = eW ? eX.slice(a ? 2 : 3, a ? 4 : 5) : [];
        return (
            1 === eq.length ? eF.push([eH(eq[0])]) : 2 === eq.length && eF.push([eH(eq[0]), eH(eq[1])]),
            {
                whatsNewBoxes: [...eF],
                bestOfBoxes: [[eH(g.N.SHOW_YOUR_STYLE)], [eH(g.N.YOUR_SPACE)], [eH(g.N.EMOJIS), eH(g.N.NO_LIMITS)]],
            }
        );
    };
