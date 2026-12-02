(n.d(t, { A0: () => eM, Tb: () => eI, Ay: () => eT }), n(321073));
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
    R = n(62234),
    A = n(324061),
    _ = n(211824),
    O = n(464066),
    v = n(792996),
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
    J = n(824614),
    Z = n(398523),
    Q = n(881373),
    ee = n(116420),
    et = n(652215),
    en = n(653684),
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
    ec = n(817695),
    eo = n(612413);
(n(92737), n(675772));
var eu = n(221596),
    em = n(107540),
    eb = n(707328),
    ef = n(30838),
    ep = n(952645),
    eh = n(40694),
    eg = n(873909),
    eN = n(336506),
    eE = n(505051),
    ex = n(817577);
let eR = "/assets/035ad0fba4997f3f.svg";
var eA = n(112992),
    e_ = n(45116),
    eO = n(679502),
    ev = n(576765),
    eP = n(88433),
    eI = (((a = {}).CONTAINED = "contained"), (a.OVERLAY = "overlay"), a),
    eM = (((s = {}).SMALL = "small"), (s.MEDIUM = "medium"), (s.LARGE = "large"), s);
let eC = new Set([g.N.YOUTUBE, g.N.XBOX_PARTNER_PASS, g.N.CODE_BLURPLE, g.N.THREE_P_PROMOTIONS, g.N.VOICEMOD]),
    eT = function () {
        let e,
            t,
            a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { analyticsLocations: s } = (0, b.Ay)(m.A.PREMIUM_MARKETING_BENTO_BOX),
            h = (0, L.A)({ analyticsLocations: s }),
            N = (0, L.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
            M = (0, r.useCallback)(() => {
                (0, T.A)(et.BVt.NITRO_HOME, { search: (0, l.As)({ perk: w.XBOX_PREMIUM_PERK_CARD_ID }) });
            }, []),
            ea = (0, r.useCallback)(() => {
                (0, j.A)({
                    subscriptionTier: z.pe.TIER_2,
                    initialPlanId: z.gD.PREMIUM_GROUP_MONTH,
                    analyticsLocations: s,
                });
            }, [s]),
            es = (0, G.TM)(),
            ei = V.A.getArticleURL(et.MVz.REFERRAL_PROGRAM),
            { shouldShowBonusOrbsUX: er, multiplier: eI } = (0, y.lk)(eu.rE.NITRO_HOME_MARKETING),
            eM = r.useRef(null),
            eT = (0, U.b)("bento_box"),
            eU = (function () {
                let { enabled: e } = Z.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" }),
                    t = (0, Q.YS)({ location: "useRecurring3PModalEligiblePartnerIds" }).functionalityEnabled,
                    { enabled: n } = ee.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" });
                return r.useMemo(() => {
                    let a = { [q.XY]: t, [q.KS]: e, [q.uV]: n };
                    return q.mY.filter((e) => a[e]);
                }, [e, t, n, void 0]);
            })().filter((e) => e !== q.uV),
            ej = {
                premiumGroup: { thumbnail: ex, assetUrl: ex },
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
                    thumbnail: ev.A,
                    assetUrl: es
                        ? "https://cdn.discordapp.com/assets/content/3f5085611f7c0ed8a1dde79c4c7f4842cd12734a4f6f7cefe043ae166257c039.mov"
                        : eP.A,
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
                threePPromotions: { thumbnail: eT ? (0, i.jsx)(el, { ref: eM }) : eR, assetUrl: eT ? void 0 : eR },
                youtube: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/67348bc7420d5ab8029fb93d7d514fcdbd39b9273c238123bb1ea90b656bfe13.webp",
                },
                xboxPartnerPass: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/6e51a46eb536e6422319f2ec4f49dc97b707b6df317f9cc144c0d2b1f4244ad0.png",
                },
            },
            ey = (function (e) {
                let { location: t } = e;
                return Y.useConfig({ location: t });
            })({ location: "bento_box" }),
            eS =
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
                })(!ey))
                    ? null
                    : (0, H.$g)(Math.round(e.amount / 6), e.currency),
            eL = (0, c.bG)([B.A], () => B.A.getPremiumTypeSubscription()),
            ek = null != eL && (0, D.Nc)(eL),
            eB = (0, $.qN)("bento_box"),
            eG =
                ((t = (0, A.A)("bento_box")),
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
                                              learnMoreHook: C,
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
                                                  (0, R.v6)());
                                          },
                                      },
                                  ],
                              }
                            : null,
                    [t],
                )),
            eV = {
                [g.N.CODE_BLURPLE]: null != eB ? eB : void 0,
                [g.N.HEXAGON_CAMPAIGN]: null != eG ? eG : void 0,
                [g.N.SERVER_PROFILES]: {
                    name: g.N.SERVER_PROFILES,
                    title: v.intl.string(v.t.I9TYMg),
                    description: v.intl.string(v.t.HMSHeH),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    onClick: h,
                    previewImage: ej.serverProfiles.thumbnail,
                    videoUrl: ej.serverProfiles.assetUrl,
                },
                [g.N.REFERRAL_PROGRAM]: {
                    name: g.N.REFERRAL_PROGRAM,
                    title: v.intl.string(v.t.tPY4o9),
                    description: v.intl.format(v.t.jRPQUH, { learnMoreLink: ei }),
                    previewImage: ej.referralProgram.thumbnail,
                    videoUrl: ej.referralProgram.assetUrl,
                },
                [g.N.CUSTOM_THEMES]: {
                    name: g.N.CUSTOM_THEMES,
                    title: v.intl.string(eh.default.XokIHM),
                    description: v.intl.string(eh.default["7esQMC"]),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: ej.customThemes.thumbnail,
                    onClick: () => {
                        (0, f.nf)(f.HP.CUSTOM_THEME);
                    },
                    videoUrl: ej.customThemes.assetUrl,
                },
                [g.N.DISPLAY_NAME_STYLES]: {
                    name: g.N.DISPLAY_NAME_STYLES,
                    title: v.intl.string(eg.default.ABtBDQ),
                    description: v.intl.string(eg.default.MFNXZh),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: ej.displayNameStyles.thumbnail,
                    onClick: N,
                    videoUrl: ej.displayNameStyles.assetUrl,
                },
                [g.N.PREMIUM_GROUP]: {
                    name: g.N.PREMIUM_GROUP,
                    title: v.intl.formatToPlainString(eb.default.VFEDDB, { premiumGroupProductName: (0, K.DP)() }),
                    description:
                        ey && null != eS
                            ? v.intl.formatToPlainString(eb.default.vmvhN5, { pricePerPerson: eS, totalMember: 5 })
                            : v.intl.formatToPlainString(eb.default.WudmR3, {
                                  totalSeats: 6,
                                  premiumGroupProductName: (0, K.DP)(),
                              }),
                    previewImage: ej.premiumGroup.thumbnail,
                    videoUrl: ej.premiumGroup.assetUrl,
                    actions: [
                        {
                            variant: "primary",
                            text: v.intl.formatToPlainString(eb.default.LwdrNi, {
                                premiumGroupProductName: (0, K.DP)(),
                            }),
                            onClick: ea,
                            icon: o.NitroWheelIcon,
                            iconPosition: "start",
                            disabled: ek,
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
                    previewImage: ej.showYourStyle.thumbnail,
                    onClick: h,
                    videoUrl: ej.showYourStyle.assetUrl,
                },
                [g.N.YOUR_SPACE]: {
                    name: g.N.YOUR_SPACE,
                    title: v.intl.string(v.t.Wme3nX),
                    description: v.intl.string(v.t["/aAIqV"]),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    previewImage: ej.yourSpace.thumbnail,
                    onClick: function () {
                        {
                            let { openUserSettings: e } = n(766075);
                            e(k.X.APPEARANCE_THEME_CATEGORY, { analyticsLocations: s });
                        }
                    },
                    videoUrl: ej.yourSpace.assetUrl,
                },
                [g.N.EMOJIS]: {
                    name: g.N.EMOJIS,
                    title: v.intl.string(v.t.zY5PPb),
                    description: v.intl.string(v.t.R5Xag2),
                    previewImage: ej.emojis.thumbnail,
                    videoUrl: ej.emojis.assetUrl,
                },
                [g.N.NO_LIMITS]: {
                    name: g.N.NO_LIMITS,
                    title: v.intl.string(v.t["6b3ydG"]),
                    description: v.intl.string(v.t["Y+IJyg"]),
                    previewImage: ej.noLimits.thumbnail,
                    videoUrl: ej.noLimits.assetUrl,
                },
                [g.N.THREE_P_PROMOTIONS]: {
                    name: g.N.THREE_P_PROMOTIONS,
                    title: eT ? v.intl.string(v.t.E4U4SS) : v.intl.string(em.default.OlObRa),
                    description: eT ? v.intl.string(v.t["B4uSy/"]) : v.intl.string(em.default["8Gl8gP"]),
                    descriptionCta: eT ? v.intl.string(v.t.RzWDqY) : v.intl.string(em.default.HINTfJ),
                    previewImage: ej[g.N.THREE_P_PROMOTIONS].thumbnail,
                    videoUrl: ej[g.N.THREE_P_PROMOTIONS].assetUrl,
                    onClick: () =>
                        (0, J.P)({
                            analyticsLocations: s,
                            partnerIds: eU,
                            isLocked: !0,
                            showXboxCard: eT,
                            title: eT ? v.intl.string(v.t.NG1e6l) : v.intl.string(v.t["7ioAjs"]),
                            subtitle: eT
                                ? v.intl.format(eN.default.zS4GBR, {
                                      termsLink: V.A.getArticleURL(et.MVz.NITRO_2_POINT_0),
                                  })
                                : v.intl.format(v.t.LOYRxB, {
                                      helpCenterLink: V.A.getArticleURL(et.MVz.RECURRING_PROMOTION),
                                  }),
                        }),
                    badgeText: eT ? void 0 : v.intl.string(v.t.y2b7CA).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                    mediaRef: eT ? eM : void 0,
                },
                [g.N.ORB_MULTIPLIER]: {
                    name: g.N.ORB_MULTIPLIER,
                    title: v.intl.string(v.t.Csf5Ol),
                    description: v.intl.format(v.t["G5k+lZ"], { bonusOrbMultiplier: eI }),
                    descriptionCta: v.intl.string(v.t.jVcuVY),
                    onClick: () => (0, S.m)({ fromContent: d.u.NITRO_HOME_PERK_CARD }),
                    badgeVariant: "expressive",
                    previewImage: ej[g.N.ORB_MULTIPLIER].thumbnail,
                    videoUrl: ej[g.N.ORB_MULTIPLIER].assetUrl,
                },
                [g.N.YOUTUBE]: {
                    name: g.N.YOUTUBE,
                    caption: (0, i.jsx)("img", { src: eO.A, alt: "YouTube Premium" }),
                    title: v.intl.string(en.default["BdIVB+"]),
                    description: v.intl.format(en.default["cCl3+a"], {
                        discountPercentage: 20,
                        months: 6,
                        helpCenterUrl: V.A.getArticleURL(et.MVz.YOUTUBE_PROMOTION),
                    }),
                    previewImage: ej[g.N.YOUTUBE].thumbnail,
                    descriptionCta: v.intl.string(en.default.VwLXyT),
                    containerClassName: eE.youtubeGradient,
                    onClick: () => {
                        (0, J.P)({
                            analyticsLocations: s,
                            partnerIds: [q.NC],
                            isLocked: !0,
                            title: v.intl.string(en.default.TDZUui),
                            subtitle: v.intl.format(en.default.dueYf1, {
                                helpCenterUrl: V.A.getArticleURL(et.MVz.YOUTUBE_PROMOTION),
                            }),
                        });
                    },
                },
                [g.N.VOICEMOD]: {
                    name: g.N.VOICEMOD,
                    caption: (0, i.jsx)("img", { src: e_.A, alt: "Voicemod" }),
                    title: v.intl.string(ep.default.pkGxhZ),
                    previewImage:
                        "https://cdn.discordapp.com/assets/content/d64968f84d9c3ff6c2a731f6744e7af9e1beb7bdc9967a49749657dde0b6da45.png",
                    description: v.intl.format(ep.default["4ABTfP"], {
                        termsUrl: V.A.getArticleURL(et.MVz.VOICEMOD_PROMOTION),
                    }),
                    descriptionCta: v.intl.string(ef.default.WMK6Pg),
                    containerClassName: eE.voicemodGradient,
                    onClick: () =>
                        (0, J.P)({
                            analyticsLocations: s,
                            partnerIds: [q.uV],
                            isLocked: !0,
                            title: v.intl.string(ep.default.AX5oOl),
                            subtitle: v.intl.format(ef.default.B1kOFr, {
                                termsUrl: V.A.getArticleURL(et.MVz.VOICEMOD_PROMOTION),
                            }),
                        }),
                },
                [g.N.XBOX_PARTNER_PASS]: {
                    name: g.N.XBOX_PARTNER_PASS,
                    caption: (0, i.jsx)("img", { src: eA.A, alt: "Xbox Game Pass" }),
                    title: v.intl.string(eN.default.IthhpG),
                    description: v.intl.format(eN.default.NKTF0a, {
                        helpCenterLink: V.A.getArticleURL(et.MVz.NITRO_2_POINT_0),
                    }),
                    previewImage: ej[g.N.XBOX_PARTNER_PASS].thumbnail,
                    containerClassName: eE.xboxGradient,
                    actions: [
                        {
                            variant: "secondary",
                            text: v.intl.string(v.t["2pG5Ga"]),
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
        function eD(e) {
            let t = eV[e];
            if (null == t) throw Error(`useBentoBoxes: missing bento config for ${e}`);
            return t;
        }
        let eY = (function (e) {
                let t = (0, Q.YS)({ location: "bento_box" }).functionalityEnabled,
                    n = (0, eo.m)({ location: "bento_box" }),
                    a = (0, U.b)("bento_box"),
                    { enabled: s } = Z.A.useConfig({ location: "bento_box" }),
                    i = null != (0, $.qN)("bento_box"),
                    r = (0, A.A)("bento_box"),
                    { enabled: l } = ee.A.useConfig({ location: "bento_box" }),
                    { enabled: d } = ec.A.useConfig({ location: "bento_box" }),
                    c = (0, ed.O9)(),
                    o = [
                        ...(n ? [g.N.YOUTUBE] : []),
                        ...(l && d ? [g.N.VOICEMOD] : []),
                        ...(a && n ? [g.N.XBOX_PARTNER_PASS] : []),
                        ...(i ? [g.N.CODE_BLURPLE] : []),
                        ...(t || s ? [g.N.THREE_P_PROMOTIONS] : []),
                        ...(e ? [g.N.ORB_MULTIPLIER] : []),
                        ...(c ? [g.N.PREMIUM_GROUP] : []),
                        g.N.DISPLAY_NAME_STYLES,
                        g.N.CUSTOM_THEMES,
                        g.N.SERVER_PROFILES,
                        g.N.REFERRAL_PROGRAM,
                    ];
                return (r && o.splice(1, 0, g.N.HEXAGON_CAMPAIGN), o);
            })(er),
            ew = [],
            eH = eY.filter((e) => eC.has(e)).length >= 3,
            eX = a ? null : eY[0];
        null != eX && ew.push([eD(eX)]);
        let eF = eY.slice(+!a, a ? 2 : 3);
        1 === eF.length ? ew.push([eD(eF[0])]) : 2 === eF.length && ew.push([eD(eF[0]), eD(eF[1])]);
        let eW = eH ? eY.slice(a ? 2 : 3, a ? 4 : 5) : [];
        return (
            1 === eW.length ? ew.push([eD(eW[0])]) : 2 === eW.length && ew.push([eD(eW[0]), eD(eW[1])]),
            {
                whatsNewBoxes: [...ew],
                bestOfBoxes: [[eD(g.N.SHOW_YOUR_STYLE)], [eD(g.N.YOUR_SPACE)], [eD(g.N.EMOJIS), eD(g.N.NO_LIMITS)]],
            }
        );
    };
