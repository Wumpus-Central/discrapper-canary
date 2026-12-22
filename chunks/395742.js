(n.d(t, { A0: () => eE, Tb: () => eh, Ay: () => ex }), n(321073));
var a,
    i,
    s = n(477900),
    r = n(582128),
    l = n(492462),
    c = n(696292),
    d = n(403581),
    o = n(793574),
    u = n(688810),
    f = n(793943),
    b = n(169099),
    m = n(28863),
    p = n(713271),
    g = n(506988),
    h = n(590202),
    E = n(332560),
    N = n(62234),
    x = n(324061),
    A = n(211824),
    R = n(879390),
    _ = n(146587),
    v = n(724052);
let O = g.uF.NITRO_HOME_PERK_CARD;
function C() {
    (0, E.iM)({ content: O, questContentCTA: h.Cy.LEARN_MORE });
}
function I(e, t) {
    return (0, s.jsx)(m.Anchor, { href: A.j, onClick: C, children: e }, t);
}
var T = n(362280),
    P = n(325499),
    y = n(778705),
    j = n(914313),
    M = n(216934),
    S = n(462463),
    U = n(780964),
    L = n(676279),
    k = n(975571),
    B = n(920050),
    w = n(852218),
    V = n(52530),
    Y = n(824614),
    D = n(398523),
    G = n(881373),
    H = n(116420),
    X = n(652215),
    W = n(220120),
    q = n(503698),
    K = n.n(q),
    z = n(915945),
    F = n(830370);
function Z(e) {
    let { className: t, ref: n } = e,
        a = r.useRef(null);
    return (
        r.useImperativeHandle(n, () => ({
            play: () => {
                a.current?.play();
            },
            pause: () => a.current?.pause(),
        })),
        (0, s.jsx)("div", {
            className: K()(t, F.k),
            children: (0, s.jsx)(z.C, { ref: a, autoplay: !1, stateMachine: "State Machine 1", fit: "contain" }),
        })
    );
}
((Z.displayName = "PremiumRewardsBentoBoxAsset"), n(667532));
var $ = n(158613),
    J = n(869649),
    Q = n(817695),
    ee = n(612413),
    et = n(682901);
(n(92737), n(675772));
var en = n(577090),
    ea = n(465784),
    ei = n(105442),
    es = n(149889),
    er = n(199760),
    el = n(667978),
    ec = n(963545),
    ed = n(351078),
    eo = n(505051);
let eu = "/assets/035ad0fba4997f3f.svg";
var ef = n(112992),
    eb = n(45116),
    em = n(679502),
    ep = n(799146),
    eg = n(88433),
    eh = (((a = {}).CONTAINED = "contained"), (a.OVERLAY = "overlay"), a),
    eE = (((i = {}).SMALL = "small"), (i.MEDIUM = "medium"), (i.LARGE = "large"), i);
let eN = new Set([p.N.YOUTUBE, p.N.XBOX_PARTNER_PASS, p.N.CODE_BLURPLE, p.N.THREE_P_PROMOTIONS, p.N.VOICEMOD]),
    ex = function () {
        let e,
            t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
            i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            { analyticsLocations: m } = (0, u.Ay)(o.A.PREMIUM_MARKETING_BENTO_BOX),
            g = (0, S.A)({ analyticsLocations: m }),
            C = (0, S.A)({ analyticsLocations: m, shouldOpenDisplayNameStyles: !0 }),
            q = (0, r.useCallback)(() => {
                (0, T.A)(X.BVt.NITRO_HOME, { search: (0, l.As)({ perk: B.XBOX_PREMIUM_PERK_CARD_ID }) });
            }, []),
            K = (0, L.TM)(),
            z = k.A.getArticleURL(X.MVz.REFERRAL_PROGRAM),
            { shouldShowBonusOrbsUX: F, multiplier: eh } = (0, j.lk)(en.rE.NITRO_HOME_MARKETING),
            eE = r.useRef(null),
            ex = (0, P.b)("bento_box"),
            eA = (function () {
                let { enabled: e } = D.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" }),
                    t = (0, G.YS)({ location: "useRecurring3PModalEligiblePartnerIds" }).functionalityEnabled,
                    { enabled: n } = H.A.useConfig({ location: "useRecurring3PModalEligiblePartnerIds" });
                return r.useMemo(() => {
                    let a = { [w.XY]: t, [w.KS]: e, [w.uV]: n };
                    return w.mY.filter((e) => a[e]);
                }, [e, t, n, void 0]);
            })()
                .filter((e) => e !== w.uV)
                .filter((e) => !a.includes(e)),
            eR = ex || (i && !eA.includes(w.XY)),
            e_ = {
                serverProfiles: {
                    thumbnail: "/assets/27e5bfe55cd9ceac.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/f1e3305670fdd4713b5a31d3f844cf0ab2bd08c0add76b161c5cf0f5c2b27d9a.mov"
                        : "https://cdn.discordapp.com/assets/content/bd43688bb3e038704c4a124b520957c0af30bcea24ac2df7d4c06691fbe76b5e.webm",
                },
                customThemes: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/707aa6cdb55e6cb15a47fb11adf8f2831a7ca23f014da397c787c6c1ed7ea0e0.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/90d41f94afc7207e0d3e296fbd8eff69f112a94b9efd6135d2e301b366361925.mov"
                        : "https://cdn.discordapp.com/assets/content/8a21690e2b300651e204b29a14f95c8b3252f2f11cf76ac79d1531518ec651c9.webm",
                },
                displayNameStyles: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/2d403069b04f11e075362fc304c28dc72d50497780c0de07c63f894a7bc68332.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/dac5f465955829a1fd9f74536e3849492486391cbe0a27668155148cb7d06203.mov"
                        : "https://cdn.discordapp.com/assets/content/49f36bae4adf729fd7fef602c1abc8b1ce163f72edee89a64ad44970f5fff986.webm",
                },
                referralProgram: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/e3b0f0782ffec7a02f1b140b3009e64b2dd22cdf5ca953f68df710eb3197d463.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/a398a9875f05c78acf38dd98c409743b486ef5ea2e661010b44ad520045ed024.mov"
                        : "https://cdn.discordapp.com/assets/content/348fa0213a61e70aa3573892b13f8825028a59ecd50dad952df05aef1f0f20f9.webm",
                },
                showYourStyle: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/b1476d645dd5e91c5ce647dcaa93964348a69e91306f74d19384330afd07ad94.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/333ea4938ac5110b4e44a57fc47c07c7c27a9bae142dd35c13758e80c340e0db.mov"
                        : "https://cdn.discordapp.com/assets/content/e7d9b53851e0284950b6f412687855eab36053ea225fb42c852dfc52d58e7da3.webm",
                },
                yourSpace: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/14a4e932f2091109eafab5febe77a0adb77ed2e811abdd59bd28c8b8ba0d50e8.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/ed51f5617416904b6f770042a2a4ed397324c8690946c73a919dd383f6b1dcab.mov"
                        : "https://cdn.discordapp.com/assets/content/f1a6a6b7512e50f319f8749704e31d40eb06d028c854d9fb86ba89ae05cc907d.webm",
                },
                emojis: {
                    thumbnail: ep.A,
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/3f5085611f7c0ed8a1dde79c4c7f4842cd12734a4f6f7cefe043ae166257c039.mov"
                        : eg.A,
                },
                noLimits: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/4d379ffac2c0b98c7b2e790c9800a35916cea7915569758b57b3d1f7f9b91682.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/a39efd6ebd57352a7cf6887285f4e13988cef7068f17d31bd4839fcbd54189e4.mov"
                        : "https://cdn.discordapp.com/assets/content/2951de28d84d4fcba8b5c4db54b094b98dca5bfb168d77d356e9896708768a5f.webm",
                },
                orbMultiplier: {
                    thumbnail:
                        "https://cdn.discordapp.com/assets/content/de126b095fb3d2353650e750d46c54b7156297482f9205ca1645a45fb0082169.png",
                    assetUrl: K
                        ? "https://cdn.discordapp.com/assets/content/a3d8a5ad88850f5dbfb86dcff1844ef525771e03d2e6bf64328980a361538f05.mov"
                        : "https://cdn.discordapp.com/assets/content/1950d090a67ef578499d21526718bbbbc01d5799318f64435930ecef3e524241.webm",
                },
                threePPromotions: { thumbnail: ex ? (0, s.jsx)(Z, { ref: eE }) : eu, assetUrl: ex ? void 0 : eu },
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
            ev = (0, V.qN)("bento_box"),
            eO =
                ((e = (0, x.A)("bento_box")),
                r.useMemo(
                    () =>
                        e
                            ? {
                                  name: p.N.HEXAGON_CAMPAIGN,
                                  title: _.intl.string(R.default["fShp/D"]),
                                  description: (0, s.jsxs)(s.Fragment, {
                                      children: [
                                          _.intl.string(R.default["8yWAvp"]),
                                          " ",
                                          _.intl.format(R.default.y2YmJv, {
                                              nonPremiumEndDate: A.Fg,
                                              premiumEndDate: A.zv,
                                              learnMoreHook: I,
                                          }),
                                      ],
                                  }),
                                  previewImage: (0, s.jsx)("div", {
                                      className: v.U,
                                      children: (0, s.jsx)(b.r, { alt: "", ariaHidden: !0, width: 320 }),
                                  }),
                                  actions: [
                                      {
                                          variant: "secondary",
                                          text: _.intl.string(_.t.uw9zI7),
                                          onClick: function () {
                                              ((0, E.iM)({ content: O, questContentCTA: h.Cy.OPEN_AD_PERK_MODAL }),
                                                  (0, N.v6)());
                                          },
                                      },
                                  ],
                              }
                            : null,
                    [e],
                )),
            eC = {
                [p.N.CODE_BLURPLE]: null != ev ? ev : void 0,
                [p.N.HEXAGON_CAMPAIGN]: null != eO ? eO : void 0,
                [p.N.SERVER_PROFILES]: {
                    name: p.N.SERVER_PROFILES,
                    title: _.intl.string(_.t.I9TYMg),
                    description: _.intl.string(_.t.HMSHeH),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    onClick: g,
                    previewImage: e_.serverProfiles.thumbnail,
                    videoUrl: e_.serverProfiles.assetUrl,
                },
                [p.N.REFERRAL_PROGRAM]: {
                    name: p.N.REFERRAL_PROGRAM,
                    title: _.intl.string(_.t.tPY4o9),
                    description: _.intl.format(_.t.jRPQUH, { learnMoreLink: z }),
                    previewImage: e_.referralProgram.thumbnail,
                    videoUrl: e_.referralProgram.assetUrl,
                },
                [p.N.CUSTOM_THEMES]: {
                    name: p.N.CUSTOM_THEMES,
                    title: _.intl.string(el.default.XokIHM),
                    description: _.intl.string(el.default["7esQMC"]),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: e_.customThemes.thumbnail,
                    onClick: () => {
                        (0, f.nf)(f.HP.CUSTOM_THEME);
                    },
                    videoUrl: e_.customThemes.assetUrl,
                },
                [p.N.DISPLAY_NAME_STYLES]: {
                    name: p.N.DISPLAY_NAME_STYLES,
                    title: _.intl.string(ec.default.ABtBDQ),
                    description: _.intl.string(ec.default.MFNXZh),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: e_.displayNameStyles.thumbnail,
                    onClick: C,
                    videoUrl: e_.displayNameStyles.assetUrl,
                },
                [p.N.SHOW_YOUR_STYLE]: {
                    name: p.N.SHOW_YOUR_STYLE,
                    title: _.intl.string(_.t.Ij3Zmv),
                    description: _.intl.string(_.t.UsOUxY),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: e_.showYourStyle.thumbnail,
                    onClick: g,
                    videoUrl: e_.showYourStyle.assetUrl,
                },
                [p.N.YOUR_SPACE]: {
                    name: p.N.YOUR_SPACE,
                    title: _.intl.string(_.t.Wme3nX),
                    description: _.intl.string(_.t["/aAIqV"]),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    previewImage: e_.yourSpace.thumbnail,
                    onClick: function () {
                        {
                            let { openUserSettings: e } = n(766075);
                            e(U.WebUserSettings.APPEARANCE_THEME_CATEGORY, { analyticsLocations: m });
                        }
                    },
                    videoUrl: e_.yourSpace.assetUrl,
                },
                [p.N.EMOJIS]: {
                    name: p.N.EMOJIS,
                    title: _.intl.string(_.t.zY5PPb),
                    description: _.intl.string(_.t.R5Xag2),
                    previewImage: e_.emojis.thumbnail,
                    videoUrl: e_.emojis.assetUrl,
                },
                [p.N.NO_LIMITS]: {
                    name: p.N.NO_LIMITS,
                    title: _.intl.string(_.t["6b3ydG"]),
                    description: _.intl.string(_.t["Y+IJyg"]),
                    previewImage: e_.noLimits.thumbnail,
                    videoUrl: e_.noLimits.assetUrl,
                },
                [p.N.THREE_P_PROMOTIONS]: {
                    name: p.N.THREE_P_PROMOTIONS,
                    title: eR ? _.intl.string(_.t.E4U4SS) : _.intl.string(ea.default.OlObRa),
                    description: eR ? _.intl.string(_.t["B4uSy/"]) : _.intl.string(ea.default["8Gl8gP"]),
                    descriptionCta: eR ? _.intl.string(_.t.RzWDqY) : _.intl.string(ea.default.HINTfJ),
                    previewImage: e_[p.N.THREE_P_PROMOTIONS].thumbnail,
                    videoUrl: e_[p.N.THREE_P_PROMOTIONS].assetUrl,
                    onClick: () =>
                        (0, Y.P)({
                            analyticsLocations: m,
                            partnerIds: eA,
                            isLocked: !0,
                            showXboxCard: ex,
                            title: ex ? _.intl.string(_.t.NG1e6l) : _.intl.string(_.t["7ioAjs"]),
                            subtitle: ex
                                ? _.intl.format(ed.default.zS4GBR, {
                                      termsLink: k.A.getArticleURL(X.MVz.NITRO_2_POINT_0),
                                  })
                                : _.intl.format(_.t.LOYRxB, {
                                      helpCenterLink: k.A.getArticleURL(X.MVz.RECURRING_PROMOTION),
                                  }),
                        }),
                    badgeText: ex ? void 0 : _.intl.string(_.t.y2b7CA).toLocaleUpperCase(),
                    badgeVariant: "expressive",
                    mediaRef: ex ? eE : void 0,
                },
                [p.N.ORB_MULTIPLIER]: {
                    name: p.N.ORB_MULTIPLIER,
                    title: _.intl.string(_.t.Csf5Ol),
                    description: _.intl.format(_.t["G5k+lZ"], { bonusOrbMultiplier: eh }),
                    descriptionCta: _.intl.string(_.t.jVcuVY),
                    onClick: () => (0, M.m)({ fromContent: c.u.NITRO_HOME_PERK_CARD }),
                    badgeVariant: "expressive",
                    previewImage: e_[p.N.ORB_MULTIPLIER].thumbnail,
                    videoUrl: e_[p.N.ORB_MULTIPLIER].assetUrl,
                    customVideoStyle: i ? eo.containedVideo : void 0,
                },
                [p.N.YOUTUBE]: {
                    name: p.N.YOUTUBE,
                    caption: (0, s.jsx)("img", { src: em.A, alt: "YouTube Premium" }),
                    title: _.intl.string(W.default["BdIVB+"]),
                    description: _.intl.format(W.default["cCl3+a"], {
                        discountPercentage: 20,
                        months: 6,
                        helpCenterUrl: k.A.getArticleURL(X.MVz.YOUTUBE_PROMOTION),
                    }),
                    previewImage: e_[p.N.YOUTUBE].thumbnail,
                    descriptionCta: _.intl.string(W.default.VwLXyT),
                    containerClassName: eo.youtubeGradient,
                    onClick: () => {
                        (0, Y.P)({
                            analyticsLocations: m,
                            partnerIds: [w.NC],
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
                    caption: (0, s.jsx)("img", { src: eb.A, alt: "Voicemod" }),
                    title: _.intl.string(es.default.pkGxhZ),
                    previewImage:
                        "https://cdn.discordapp.com/assets/content/d64968f84d9c3ff6c2a731f6744e7af9e1beb7bdc9967a49749657dde0b6da45.png",
                    description: _.intl.format(es.default["4ABTfP"], {
                        termsUrl: k.A.getArticleURL(X.MVz.VOICEMOD_PROMOTION),
                    }),
                    descriptionCta: _.intl.string(ei.default.WMK6Pg),
                    containerClassName: eo.voicemodGradient,
                    onClick: () =>
                        (0, Y.P)({
                            analyticsLocations: m,
                            partnerIds: [w.uV],
                            isLocked: !0,
                            title: _.intl.string(es.default.AX5oOl),
                            subtitle: _.intl.format(ei.default.B1kOFr, {
                                termsUrl: k.A.getArticleURL(X.MVz.VOICEMOD_PROMOTION),
                            }),
                        }),
                },
                [p.N.PHOENIX]: {
                    name: p.N.PHOENIX,
                    title: _.intl.string(er.default.JnpDLK),
                    description: _.intl.string(er.default.PmXq4H),
                    previewImage: e_[p.N.PHOENIX].thumbnail,
                    badgeText: _.intl.string(_.t.EYxi0o).toLocaleUpperCase(),
                    badgeVariant: "inverted",
                    actions: [
                        {
                            variant: "secondary",
                            text: _.intl.string(_.t["2pG5Ga"]),
                            onClick: () => (0, y.A)({ subscriptionTier: et.pe.TIER_2, analyticsLocations: m }),
                            icon: d.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
                [p.N.XBOX_PARTNER_PASS]: {
                    name: p.N.XBOX_PARTNER_PASS,
                    caption: (0, s.jsx)("img", { src: ef.A, alt: "Xbox Game Pass" }),
                    title: _.intl.string(ed.default.IthhpG),
                    description: _.intl.format(ed.default.NKTF0a, {
                        helpCenterLink: k.A.getArticleURL(X.MVz.NITRO_2_POINT_0),
                    }),
                    previewImage: e_[p.N.XBOX_PARTNER_PASS].thumbnail,
                    containerClassName: eo.xboxGradient,
                    actions: [
                        {
                            variant: "secondary",
                            text: _.intl.string(_.t["2pG5Ga"]),
                            onClick: () =>
                                (0, y.A)({
                                    subscriptionTier: et.pe.TIER_2,
                                    analyticsLocations: m,
                                    onSubscriptionConfirmation: q,
                                }),
                            icon: d.NitroWheelIcon,
                            iconPosition: "start",
                        },
                    ],
                },
            };
        function eI(e) {
            let t = eC[e];
            if (null == t) throw Error(`useBentoBoxes: missing bento config for ${e}`);
            return t;
        }
        let eT = (function (e) {
                let t = (0, G.YS)({ location: "bento_box" }).functionalityEnabled,
                    n = (0, ee.m)({ location: "bento_box" }),
                    a = (0, P.b)("bento_box"),
                    { enabled: i } = D.A.useConfig({ location: "bento_box" }),
                    s = null != (0, V.qN)("bento_box"),
                    r = (0, x.A)("bento_box"),
                    { enabled: l } = H.A.useConfig({ location: "bento_box" }),
                    { enabled: c } = Q.A.useConfig({ location: "bento_box" }),
                    { available: d } = (0, $.Z1)(),
                    o = (0, J.q)("bento_box", d),
                    u = [
                        ...(n ? [p.N.YOUTUBE] : []),
                        ...(l && c ? [p.N.VOICEMOD] : []),
                        ...(a && n ? [p.N.XBOX_PARTNER_PASS] : []),
                        ...(s ? [p.N.CODE_BLURPLE] : []),
                        ...(t || i ? [p.N.THREE_P_PROMOTIONS] : []),
                        ...(e ? [p.N.ORB_MULTIPLIER] : []),
                        p.N.DISPLAY_NAME_STYLES,
                        p.N.CUSTOM_THEMES,
                        p.N.SERVER_PROFILES,
                        p.N.REFERRAL_PROGRAM,
                    ];
                return (o && u.unshift(p.N.PHOENIX), r && u.splice(1, 0, p.N.HEXAGON_CAMPAIGN), u);
            })(F).filter(
                (e) =>
                    0 === a.length ||
                    (e === p.N.VOICEMOD ? !a.includes(w.uV) : e !== p.N.THREE_P_PROMOTIONS || eA.length > 0),
            ),
            eP = [],
            ey = eT.filter((e) => eN.has(e)).length >= 3,
            ej = t ? null : eT[0];
        null != ej && eP.push([eI(ej)]);
        let eM = eT.slice(+!t, t ? 2 : 3);
        1 === eM.length ? eP.push([eI(eM[0])]) : 2 === eM.length && eP.push([eI(eM[0]), eI(eM[1])]);
        let eS = ey ? eT.slice(t ? 2 : 3, t ? 4 : 5) : [];
        return (
            1 === eS.length ? eP.push([eI(eS[0])]) : 2 === eS.length && eP.push([eI(eS[0]), eI(eS[1])]),
            {
                whatsNewBoxes: [...eP],
                bestOfBoxes: [[eI(p.N.SHOW_YOUR_STYLE)], [eI(p.N.YOUR_SPACE)], [eI(p.N.EMOJIS), eI(p.N.NO_LIMITS)]],
            }
        );
    };
