(n.d(t, { A0: () => eg, Tb: () => eh, Ay: () => eN }), n(321073));
var a,
    s,
    i = n(477900),
    r = n(582128),
    l = n(492462),
    d = n(696292),
    c = n(403581),
    o = n(793574),
    u = n(688810),
    b = n(793943),
    m = n(169099),
    f = n(28863),
    p = n(713271),
    h = n(506988),
    g = n(590202),
    E = n(332560),
    N = n(62234),
    x = n(324061),
    A = n(211824),
    R = n(879390),
    _ = n(146587),
    v = n(724052);
let O = h.uF.NITRO_HOME_PERK_CARD;
function I() {
    (0, E.iM)({ content: O, questContentCTA: g.Cy.LEARN_MORE });
}
function C(e, t) {
    return (0, i.jsx)(f.Anchor, { href: A.j, onClick: I, children: e }, t);
}
var P = n(362280),
    T = n(325499),
    M = n(778705),
    j = n(914313),
    y = n(216934),
    U = n(462463),
    L = n(780964),
    S = n(676279),
    k = n(975571),
    B = n(920050),
    V = n(852218),
    Y = n(52530),
    w = n(824614),
    D = n(398523),
    H = n(881373),
    G = n(116420),
    X = n(652215),
    W = n(220120),
    K = n(503698),
    z = n.n(K),
    F = n(915945),
    q = n(830370);
function $(e) {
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
            className: z()(t, q.k),
            children: (0, i.jsx)(F.C, { ref: a, autoplay: !1, stateMachine: "State Machine 1", fit: "contain" }),
        })
    );
}
(($.displayName = "PremiumRewardsBentoBoxAsset"), n(667532));
var J = n(869649),
    Z = n(817695),
    Q = n(612413),
    ee = n(682901);
(n(92737), n(675772));
var et = n(577090),
    en = n(465784),
    ea = n(105442),
    es = n(149889),
    ei = n(199760),
    er = n(667978),
    el = n(963545),
    ed = n(351078),
    ec = n(505051);
let eo = "/assets/035ad0fba4997f3f.svg";
var eu = n(112992),
    eb = n(45116),
    em = n(679502),
    ef = n(799146),
    ep = n(88433),
    eh = (((a = {}).CONTAINED = "contained"), (a.OVERLAY = "overlay"), a),
    eg = (((s = {}).SMALL = "small"), (s.MEDIUM = "medium"), (s.LARGE = "large"), s);
let eE = new Set([p.N.YOUTUBE, p.N.XBOX_PARTNER_PASS, p.N.CODE_BLURPLE, p.N.THREE_P_PROMOTIONS, p.N.VOICEMOD]),
    eN = function () {
        let e,
            t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
            s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            { analyticsLocations: f } = (0, u.Ay)(o.A.PREMIUM_MARKETING_BENTO_BOX),
            h = (0, U.A)({ analyticsLocations: f }),
            I = (0, U.A)({ analyticsLocations: f, shouldOpenDisplayNameStyles: !0 }),
            K = (0, r.useCallback)(() => {
                (0, P.A)(X.BVt.NITRO_HOME, { search: (0, l.As)({ perk: B.XBOX_PREMIUM_PERK_CARD_ID }) });
            }, []),
            z = (0, S.TM)(),
            F = k.A.getArticleURL(X.MVz.REFERRAL_PROGRAM),
            { shouldShowBonusOrbsUX: q, multiplier: eh } = (0, j.lk)(et.rE.NITRO_HOME_MARKETING),
            eg = r.useRef(null),
            eN = (0, T.b)("bento_box"),
            ex = (function () {
                let { enabled: e } = D.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" }),
                    t = (0, H.YS)({ location: "useRecurring3PModalEligiblePartnerIds" }).functionalityEnabled,
                    { enabled: n } = G.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" });
                return r.useMemo(() => {
                    let a = { [V.XY]: t, [V.KS]: e, [V.uV]: n };
                    return V.mY.filter((e) => a[e]);
                }, [e, t, n, void 0]);
            })()
                .filter((e) => e !== V.uV)
                .filter((e) => !a.includes(e)),
            eA = eN || (s && !ex.includes(V.XY)),
            eR = {
                serverProfiles: {
                    thumbnail: "/assets/27e5bfe55cd9ceac.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/f1e3305670fdd4713b5a31d3f844cf0ab2bd08c0add76b161c5cf0f5c2b27d9a.mov"
                        : "https://cdn.discordapp.com/assets/content/bd43688bb3e038704c4a124b520957c0af30bcea24ac2df7d4c06691fbe76b5e.webm",
                },
                customThemes: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/707aa6cdb55e6cb15a47fb11adf8f2831a7ca23f014da397c787c6c1ed7ea0e0.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/90d41f94afc7207e0d3e296fbd8eff69f112a94b9efd6135d2e301b366361925.mov"
                        : "https://cdn.discordapp.com/assets/content/8a21690e2b300651e204b29a14f95c8b3252f2f11cf76ac79d1531518ec651c9.webm",
                },
                displayNameStyles: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/2d403069b04f11e075362fc304c28dc72d50497780c0de07c63f894a7bc68332.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/dac5f465955829a1fd9f74536e3849492486391cbe0a27668155148cb7d06203.mov"
                        : "https://cdn.discordapp.com/assets/content/49f36bae4adf729fd7fef602c1abc8b1ce163f72edee89a64ad44970f5fff986.webm",
                },
                referralProgram: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/e3b0f0782ffec7a02f1b140b3009e64b2dd22cdf5ca953f68df710eb3197d463.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/a398a9875f05c78acf38dd98c409743b486ef5ea2e661010b44ad520045ed024.mov"
                        : "https://cdn.discordapp.com/assets/content/348fa0213a61e70aa3573892b13f8825028a59ecd50dad952df05aef1f0f20f9.webm",
                },
                showYourStyle: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/b1476d645dd5e91c5ce647dcaa93964348a69e91306f74d19384330afd07ad94.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/333ea4938ac5110b4e44a57fc47c07c7c27a9bae142dd35c13758e80c340e0db.mov"
                        : "https://cdn.discordapp.com/assets/content/e7d9b53851e0284950b6f412687855eab36053ea225fb42c852dfc52d58e7da3.webm",
                },
                yourSpace: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/14a4e932f2091109eafab5febe77a0adb77ed2e811abdd59bd28c8b8ba0d50e8.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/ed51f5617416904b6f770042a2a4ed397324c8690946c73a919dd383f6b1dcab.mov"
                        : "https://cdn.discordapp.com/assets/content/f1a6a6b7512e50f319f8749704e31d40eb06d028c854d9fb86ba89ae05cc907d.webm",
                },
                emojis: {
                    thumbnail: ef.A,
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/3f5085611f7c0ed8a1dde79c4c7f4842cd12734a4f6f7cefe043ae166257c039.mov"
                        : ep.A,
                },
                noLimits: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/4d379ffac2c0b98c7b2e790c9800a35916cea7915569758b57b3d1f7f9b91682.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/a39efd6ebd57352a7cf6887285f4e13988cef7068f17d31bd4839fcbd54189e4.mov"
                        : "https://cdn.discordapp.com/assets/content/2951de28d84d4fcba8b5c4db54b094b98dca5bfb168d77d356e9896708768a5f.webm",
                },
                orbMultiplier: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/de126b095fb3d2353650e750d46c54b7156297482f9205ca1645a45fb0082169.png",
                    assetUrl: z
                        ? "https://cdn.discordapp.com/assets/content/a3d8a5ad88850f5dbfb86dcff1844ef525771e03d2e6bf64328980a361538f05.mov"
                        : "https://cdn.discordapp.com/assets/content/1950d090a67ef578499d21526718bbbbc01d5799318f64435930ecef3e524241.webm",
                },
                threePPromotions: { thumbnail: eN ? (0, i.jsx)($, { ref: eg }) : eo, assetUrl: eN ? void 0 : eo },
                youtube: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/67348bc7420d5ab8029fb93d7d514fcdbd39b9273c238123bb1ea90b656bfe13.webp",
                },
                xboxPartnerPass: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/6e51a46eb536e6422319f2ec4f49dc97b707b6df317f9cc144c0d2b1f4244ad0.png",
                },
                phoenix: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/4e736b5de6b17d0031107f1d15aeb7e7918ef6fd015faac2e7c9ef2ed2805507.png",
                },
            },
            e_ = (0, Y.qN)("bento_box"),
            ev =
                ((e = (0, x.A)("bento_box")),
                r.useMemo(
                    () =>
                        e
                            ? {
                                  name: p.N.HEXAGON_CAMPAIGN,
                                  title: _.intl.string(R.default["fShp/D"]),
                                  description: (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          _.intl.string(R.default["8yWAvp"]),
                                          " ",
                                          _.intl.format(R.default.y2YmJv, {
                                              nonPremiumEndDate: A.Fg,
                                              premiumEndDate: A.zv,
                                              learnMoreHook: C,
                                          }),
                                      ],
                                  }),
                                  previewImage: (0, i.jsx)("div", {
                                      className: v.U,
                                      children: (0, i.jsx)(m.r, { alt: "", ariaHidden: !0, width: 320 }),
                                  }),
                                  actions: [
                                      {
                                          variant: "secondary",
                                          text: _.intl.string(_.t.uw9zI7),
                                          onClick: function () {
                                              ((0, E.iM)({ content: O, questContentCTA: g.Cy.OPEN_AD_PERK_MODAL }),
                                                  (0, N.v6)());
                                          },
                                      },
                                  ],
                              }
                            : null,
                    [e],
                )),
            eO = {
                [p.N.CODE_BLURPLE]: null != e_ ? e_ : void 0,
                [p.N.HEXAGON_CAMPAIGN]: null != ev ? ev : void 0,
                [p.N.SERVER_PROFILES]: {
                    name: p.N.SERVER_PROFILES,
                    title: _.intl.string(_.t.I9TYMg),
                    description: _.intl.string(_.t.HMSHeH),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    onClick: h,
                    previewImage: eR.serverProfiles.thumbnail,
                    videoUrl: eR.serverProfiles.assetUrl,
                },
                [p.N.REFERRAL_PROGRAM]: {
                    name: p.N.REFERRAL_PROGRAM,
                    title: _.intl.string(_.t.tPY4o9),
                    description: _.intl.format(_.t.jRPQUH, { learnMoreLink: F }),
                    previewImage: eR.referralProgram.thumbnail,
                    videoUrl: eR.referralProgram.assetUrl,
                },
                [p.N.CUSTOM_THEMES]: {
                    name: p.N.CUSTOM_THEMES,
                    title: _.intl.string(er.default.XokIHM),
                    description: _.intl.string(er.default["7esQMC"]),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: eR.customThemes.thumbnail,
                    onClick: () => {
                        (0, b.nf)(b.HP.CUSTOM_THEME);
                    },
                    videoUrl: eR.customThemes.assetUrl,
                },
                [p.N.DISPLAY_NAME_STYLES]: {
                    name: p.N.DISPLAY_NAME_STYLES,
                    title: _.intl.string(el.default.ABtBDQ),
                    description: _.intl.string(el.default.MFNXZh),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: eR.displayNameStyles.thumbnail,
                    onClick: I,
                    videoUrl: eR.displayNameStyles.assetUrl,
                },
                [p.N.SHOW_YOUR_STYLE]: {
                    name: p.N.SHOW_YOUR_STYLE,
                    title: _.intl.string(_.t.Ij3Zmv),
                    description: _.intl.string(_.t.UsOUxY),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: eR.showYourStyle.thumbnail,
                    onClick: h,
                    videoUrl: eR.showYourStyle.assetUrl,
                },
                [p.N.YOUR_SPACE]: {
                    name: p.N.YOUR_SPACE,
                    title: _.intl.string(_.t.Wme3nX),
                    description: _.intl.string(_.t["/aAIqV"]),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: eR.yourSpace.thumbnail,
                    onClick: function () {
                        {
                            let { openUserSettings: e } = n(766075);
                            e(L.WebUserSettings.APPEARANCE_THEME_CATEGORY, { analyticsLocations: f });
                        }
                    },
                    videoUrl: eR.yourSpace.assetUrl,
                },
                [p.N.EMOJIS]: {
                    name: p.N.EMOJIS,
                    title: _.intl.string(_.t.zY5PPb),
                    description: _.intl.string(_.t.R5Xag2),
                    previewImage: eR.emojis.thumbnail,
                    videoUrl: eR.emojis.assetUrl,
                },
                [p.N.NO_LIMITS]: {
                    name: p.N.NO_LIMITS,
                    title: _.intl.string(_.t["6b3ydG"]),
                    description: _.intl.string(_.t["Y+IJyg"]),
                    previewImage: eR.noLimits.thumbnail,
                    videoUrl: eR.noLimits.assetUrl,
                },
                [p.N.THREE_P_PROMOTIONS]: {
                    name: p.N.THREE_P_PROMOTIONS,
                    title: eA ? _.intl.string(_.t.E4U4SS) : _.intl.string(en.default.OlObRa),
                    description: eA ? _.intl.string(_.t["B4uSy/"]) : _.intl.string(en.default["8Gl8gP"]),
                    descriptionCta: eA ? _.intl.string(_.t.RzWDqY) : _.intl.string(en.default.HINTfJ),
                    previewImage: eR[p.N.THREE_P_PROMOTIONS].thumbnail,
                    videoUrl: eR[p.N.THREE_P_PROMOTIONS].assetUrl,
                    onClick: () =>
                        (0, w.P)({
                            analyticsLocations: f,
                            partnerIds: ex,
                            isLocked: !0,
                            showXboxCard: eN,
                            title: eN ? _.intl.string(_.t.NG1e6l) : _.intl.string(_.t["7ioAjs"]),
                            subtitle: eN
                                ? _.intl.format(ed.default.zS4GBR, {
                                      termsLink: k.A.getArticleURL(X.MVz.NITRO_2_POINT_0),
                                  })
                                : _.intl.format(_.t.LOYRxB, {
                                      helpCenterLink: k.A.getArticleURL(X.MVz.RECURRING_PROMOTION),
                                  }),
                        }),
                    badgeText: eN ? void 0 : _.intl.string(_.t.y2b7CA).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                    mediaRef: eN ? eg : void 0,
                },
                [p.N.ORB_MULTIPLIER]: {
                    name: p.N.ORB_MULTIPLIER,
                    title: _.intl.string(_.t.Csf5Ol),
                    description: _.intl.format(_.t["G5k+lZ"], { bonusOrbMultiplier: eh }),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    onClick: () => (0, y.m)({ fromContent: d.u.NITRO_HOME_PERK_CARD }),
                    badgeVariant: "expressive",
                    previewImage: eR[p.N.ORB_MULTIPLIER].thumbnail,
                    videoUrl: eR[p.N.ORB_MULTIPLIER].assetUrl,
                    customVideoStyle: s ? ec.containedVideo : void 0,
                },
                [p.N.YOUTUBE]: {
                    name: p.N.YOUTUBE,
                    caption: (0, i.jsx)("img", { src: em.A, alt: "YouTube Premium" }),
                    title: _.intl.string(W.default["BdIVB+"]),
                    description: _.intl.format(W.default["cCl3+a"], {
                        discountPercentage: 20,
                        months: 6,
                        helpCenterUrl: k.A.getArticleURL(X.MVz.YOUTUBE_PROMOTION),
                    }),
                    previewImage: eR[p.N.YOUTUBE].thumbnail,
                    descriptionCta: _.intl.string(W.default.VwLXyT),
                    containerClassName: ec.youtubeGradient,
                    onClick: () => {
                        (0, w.P)({
                            analyticsLocations: f,
                            partnerIds: [V.NC],
                            isLocked: !0,
                            title: _.intl.string(W.default.TDZUui),
                            subtitle: _.intl.format(W.default.dueYf1, {
                                helpCenterUrl: k.A.getArticleURL(X.MVz.YOUTUBE_PROMOTION),
                            }),
                        });
                    },
                },
                [p.N.VOICEMOD]: {
                    name: p.N.VOICEMOD,
                    caption: (0, i.jsx)("img", { src: eb.A, alt: "Voicemod" }),
                    title: _.intl.string(es.default.pkGxhZ),
                    previewImage:
                        "https://cdn.discordapp.com/assets/content/d64968f84d9c3ff6c2a731f6744e7af9e1beb7bdc9967a49749657dde0b6da45.png",
                    description: _.intl.format(es.default["4ABTfP"], {
                        termsUrl: k.A.getArticleURL(X.MVz.VOICEMOD_PROMOTION),
                    }),
                    descriptionCta: _.intl.string(ea.default.WMK6Pg),
                    containerClassName: ec.voicemodGradient,
                    onClick: () =>
                        (0, w.P)({
                            analyticsLocations: f,
                            partnerIds: [V.uV],
                            isLocked: !0,
                            title: _.intl.string(es.default.AX5oOl),
                            subtitle: _.intl.format(ea.default.B1kOFr, {
                                termsUrl: k.A.getArticleURL(X.MVz.VOICEMOD_PROMOTION),
                            }),
                        }),
                },
                [p.N.PHOENIX]: {
                    name: p.N.PHOENIX,
                    title: _.intl.string(ei.default.JnpDLK),
                    description: _.intl.string(ei.default.PmXq4H),
                    previewImage: eR[p.N.PHOENIX].thumbnail,
                    badgeText: _.intl.string(_.t.EYxi0o).toLocaleUpperCase(),
                    badgeVariant: "inverted",
                    actions: [
                        {
                            variant: "secondary",
                            text: _.intl.string(_.t["2pG5Ga"]),
                            onClick: () => (0, M.A)({ subscriptionTier: ee.pe.TIER_2, analyticsLocations: f }),
                            icon: c.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
                [p.N.XBOX_PARTNER_PASS]: {
                    name: p.N.XBOX_PARTNER_PASS,
                    caption: (0, i.jsx)("img", { src: eu.A, alt: "Xbox Game Pass" }),
                    title: _.intl.string(ed.default.IthhpG),
                    description: _.intl.format(ed.default.NKTF0a, {
                        helpCenterLink: k.A.getArticleURL(X.MVz.NITRO_2_POINT_0),
                    }),
                    previewImage: eR[p.N.XBOX_PARTNER_PASS].thumbnail,
                    containerClassName: ec.xboxGradient,
                    actions: [
                        {
                            variant: "secondary",
                            text: _.intl.string(_.t["2pG5Ga"]),
                            onClick: () =>
                                (0, M.A)({
                                    subscriptionTier: ee.pe.TIER_2,
                                    analyticsLocations: f,
                                    onSubscriptionConfirmation: K,
                                }),
                            icon: c.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
            };
        function eI(e) {
            let t = eO[e];
            if (null == t) throw Error(`useBentoBoxes: missing bento config for ${e}`);
            return t;
        }
        let eC = (function (e) {
                let t = (0, H.YS)({ location: "bento_box" }).functionalityEnabled,
                    n = (0, Q.m)({ location: "bento_box" }),
                    a = (0, T.b)("bento_box"),
                    { enabled: s } = D.A.useConfig({ location: "bento_box" }),
                    i = null != (0, Y.qN)("bento_box"),
                    r = (0, x.A)("bento_box"),
                    { enabled: l } = G.A.useConfig({ location: "bento_box" }),
                    { enabled: d } = Z.A.useConfig({ location: "bento_box" }),
                    c = (0, J.q)("bento_box"),
                    o = [
                        ...(n ? [p.N.YOUTUBE] : []),
                        ...(l && d ? [p.N.VOICEMOD] : []),
                        ...(a && n ? [p.N.XBOX_PARTNER_PASS] : []),
                        ...(i ? [p.N.CODE_BLURPLE] : []),
                        ...(t || s ? [p.N.THREE_P_PROMOTIONS] : []),
                        ...(e ? [p.N.ORB_MULTIPLIER] : []),
                        p.N.DISPLAY_NAME_STYLES,
                        p.N.CUSTOM_THEMES,
                        p.N.SERVER_PROFILES,
                        p.N.REFERRAL_PROGRAM,
                    ];
                return (c && o.unshift(p.N.PHOENIX), r && o.splice(1, 0, p.N.HEXAGON_CAMPAIGN), o);
            })(q).filter(
                (e) =>
                    0 === a.length ||
                    (e === p.N.VOICEMOD ? !a.includes(V.uV) : e !== p.N.THREE_P_PROMOTIONS || ex.length > 0),
            ),
            eP = [],
            eT = eC.filter((e) => eE.has(e)).length >= 3,
            eM = t ? null : eC[0];
        null != eM && eP.push([eI(eM)]);
        let ej = eC.slice(+!t, t ? 2 : 3);
        1 === ej.length ? eP.push([eI(ej[0])]) : 2 === ej.length && eP.push([eI(ej[0]), eI(ej[1])]);
        let ey = eT ? eC.slice(t ? 2 : 3, t ? 4 : 5) : [];
        return (
            1 === ey.length ? eP.push([eI(ey[0])]) : 2 === ey.length && eP.push([eI(ey[0]), eI(ey[1])]),
            {
                whatsNewBoxes: [...eP],
                bestOfBoxes: [[eI(p.N.SHOW_YOUR_STYLE)], [eI(p.N.YOUR_SPACE)], [eI(p.N.EMOJIS), eI(p.N.NO_LIMITS)]],
            }
        );
    };
