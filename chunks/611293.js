i.d(t, { K4: () => e2 });
var s = i(477900),
    n = i(582128),
    r = i(855986),
    a = i(444927),
    l = i(793574),
    o = i(688810),
    c = i(361158),
    d = i(71393),
    u = i(287809),
    m = i(129230),
    g = i(203982),
    T = i(831259),
    E = i(559106),
    _ = i(939249),
    h = i(789645),
    p = i(516521),
    f = i(940456),
    A = i(831617),
    I = i(475669),
    S = i(645619),
    x = i(517352),
    v = i(406810),
    R = i(834730),
    N = i(28863),
    b = i(641436),
    j = i(807098),
    G = i(637706),
    C = i(788883),
    y = i(7667),
    M = i(990854);
function U() {
    let e = (0, b.uF)(x.oW.GUILD_BOOST_MARKETING_PAGE_BANNER),
        t = (0, j.T)(e?.surface.asset),
        { countdownText: i, terms: n } = (0, y.A)(e?.promotionId ?? "");
    if (null == e) return null;
    let { surface: r, id: a, promotionId: l, componentType: o } = e,
        c = (0, G.C)(r.helpArticle, ""),
        d = [r.body, n].filter((e) => "" !== e).join(" ");
    return (0, s.jsxs)("div", {
        className: M.kL,
        children: [
            (0, s.jsx)(C.A, { componentType: o, componentId: a, promotionId: l }),
            null != t && "" !== t && (0, s.jsx)("img", { src: t, className: M.LY, alt: "" }),
            (0, s.jsxs)("div", {
                className: M.er,
                children: [
                    null != i &&
                        (0, s.jsxs)("div", {
                            className: M.qW,
                            children: [
                                (0, s.jsx)(v.ClockIcon, {
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: "currentColor",
                                    className: M.y,
                                }),
                                (0, s.jsx)(R.E, { variant: "body-xs/semibold", color: "text-default", children: i }),
                            ],
                        }),
                    (0, s.jsxs)("div", {
                        children: [
                            (0, s.jsx)(R.E, { variant: "body-md/semibold", color: "text-default", children: r.header }),
                            (0, s.jsxs)(R.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                children: [
                                    d,
                                    null != c &&
                                        (0, s.jsxs)(s.Fragment, {
                                            children: [
                                                "" !== d && " ",
                                                (0, s.jsx)(N.Anchor, {
                                                    className: M.nf,
                                                    href: c.url,
                                                    children: c.linkText,
                                                }),
                                            ],
                                        }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var P = i(414184),
    V = i(503698),
    L = i.n(V),
    O = i(534514),
    D = i(104510),
    k = i(646514),
    w = i(43990),
    B = i(597770),
    z = i(682163),
    F = i(778705),
    H = i(864310),
    Q = i(338548),
    W = i(178368),
    K = i(927578),
    Y = i(987144),
    J = i(363075),
    Z = i(19399),
    q = i(682901),
    $ = i(792996);
function X() {
    let e = (0, J.r6)(),
        t = (0, r.bG)([u.default], () => u.default.getCurrentUser()?.isPremiumGroupMember() === !0);
    return e && !t;
}
function ee(e) {
    let { analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, o.Ay)();
    return (0, s.jsx)(w.$, {
        variant: "expressive",
        text: $.intl.string($.t.zpi5pg),
        onClick: function () {
            (0, Z.A)({ subscriptionTier: q.pe.TIER_2, analyticsLocations: i, analyticsObject: t });
        },
    });
}
var et = i(652215),
    ei = i(673555);
let es = function (e) {
    let { className: t, closeLayer: i, guild: a, onCtaVisibilityChange: l } = e,
        c = n.useRef(null),
        d = (0, r.bG)([u.default], () => u.default.getCurrentUser()),
        m = (0, r.bG)([W.A], () => W.A.boostSlots),
        g = d?.isPremiumGroupMember(),
        { analyticsLocations: E } = (0, o.Ay)(),
        [_, h] = n.useState(!1),
        p = X(),
        f = n.useMemo(
            () =>
                Object.keys(m).filter((e) => {
                    let t = m[e];
                    return null != t.premiumGuildSubscription && t.premiumGuildSubscription.guildId === a.id;
                }).length,
            [m, a.id],
        ),
        A = (0, H.A)(e.guild.id).total;
    return (0, s.jsxs)("div", {
        className: L()(ei.kL, t),
        children: [
            (0, s.jsxs)("div", {
                className: ei.$R,
                children: [
                    (0, s.jsx)(z.Ay, { className: ei.$f, guild: a, size: z.Ay.Sizes.LARGER, iconSize: 70, active: !0 }),
                    (0, s.jsxs)("div", {
                        className: ei.CR,
                        children: [
                            (0, s.jsx)(O.D, { className: ei.J5, variant: "heading-lg/semibold", children: a.name }),
                            (0, s.jsxs)("div", {
                                className: ei.SJ,
                                children: [
                                    (0, s.jsx)(D.BoostGemIcon, {
                                        color:
                                            A > 0 ? k.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH : "currentColor",
                                        className: L()(ei.Me, { [ei.S3]: A > 0 }),
                                    }),
                                    (0, s.jsx)(R.E, {
                                        className: ei.n,
                                        variant: "body-md/semibold",
                                        children: $.intl.format($.t["pob/cL"], { subscriptions: A }),
                                    }),
                                ],
                            }),
                            f > 0
                                ? (0, s.jsx)(R.E, {
                                      className: ei.EV,
                                      variant: "body-sm/normal",
                                      children: $.intl.format($.t.Jeto2u, { numSubscriptions: f }),
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: ei.mY,
                children: [
                    (0, s.jsx)("h1", { className: ei.R_, children: $.intl.string($.t.N4sqzL) }),
                    g ? (0, s.jsx)(Q.A, { alwaysWhite: !0 }) : null,
                    (0, s.jsxs)("div", {
                        className: ei.Sq,
                        children: [
                            (0, s.jsx)(T.L, {
                                innerRef: c,
                                onChange: l,
                                threshold: 0.9,
                                children: (0, s.jsx)("div", {
                                    ref: c,
                                    className: ei.dp,
                                    children: p
                                        ? (0, s.jsx)(ee, {
                                              analyticsLocation: {
                                                  page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: et.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: et.ZSU.BUTTON_CTA,
                                                  objectType: et.btD.BUY,
                                              },
                                          })
                                        : (0, s.jsx)(w.$, {
                                              variant: "expressive",
                                              size: "md",
                                              icon: D.BoostGemIcon,
                                              text: $.intl.string($.t.gKmQ1G),
                                              onClick: async function () {
                                                  (h(!0),
                                                      await (0, Y.g)({
                                                          analyticsLocations: E,
                                                          analyticsLocation: {
                                                              page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                                              section: et.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                              object: et.ZSU.BUTTON_CTA,
                                                              objectType: et.btD.BUY,
                                                          },
                                                          guild: a,
                                                          closeLayer: i,
                                                      }),
                                                      h(!1));
                                              },
                                              loading: _,
                                              disabled: g,
                                          }),
                                }),
                            }),
                            K.Ay.hasFreeBoosts(d) || K.Ay.isPremium(d, q.PremiumTypes.TIER_2)
                                ? (0, s.jsx)(w.$, {
                                      variant: "secondary",
                                      size: "md",
                                      icon: B.GiftIcon,
                                      text: $.intl.string($.t["8MYSQw"]),
                                      onClick: function () {
                                          (0, F.A)({
                                              subscriptionTier: q.pe.TIER_2,
                                              isGift: !0,
                                              analyticsLocations: E,
                                              analyticsObject: {
                                                  page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: et.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: et.ZSU.BUTTON_ICON,
                                                  objectType: et.btD.GIFT,
                                              },
                                              onClose: (e) => e && i(),
                                          });
                                      },
                                  })
                                : (0, s.jsx)(w.$, {
                                      variant: "secondary",
                                      size: "md",
                                      text: $.intl.string($.t.Q43TvC),
                                      onClick: function () {
                                          (0, F.A)({
                                              initialPlanId: null,
                                              subscriptionTier: q.pe.TIER_2,
                                              analyticsLocations: E,
                                              analyticsObject: {
                                                  page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: et.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: et.ZSU.BUTTON_ICON,
                                                  objectType: et.btD.BUY,
                                              },
                                              onClose: (e) => e && i(),
                                          });
                                      },
                                      disabled: g,
                                  }),
                        ],
                    }),
                ],
            }),
        ],
    });
};
var en = i(232122),
    er = i(366010),
    ea = i(736653),
    el = i(303136),
    eo = i(676279),
    ec = i(432528);
function ed(e) {
    let { className: t } = e,
        i = (0, ea.Ay)(),
        n = (0, er.q)(i),
        r = (0, eo.TM)()
            ? n
                ? "https://cdn.discordapp.com/assets/content/8890fba87ecb3f990dce6db1bacdad17315a2cffe4d7283344081eee03d8cc56.mp4"
                : "https://cdn.discordapp.com/assets/content/6aea381b0f52d09809a9f8d67b0af01fb94b2646164361e321652beed97cf2ec.mp4"
            : n
              ? "https://cdn.discordapp.com/assets/content/efb7e2ce9b9536e7e9fffdc31d66f89a6035f8f6168afa555fa3fccc34b1977d.webm"
              : "https://cdn.discordapp.com/assets/content/aedb1f458fe4c95624bfe88e0486722d0b6ccc8dfcf0e9878f04d8431252be44.webm";
    return (0, s.jsxs)("div", {
        className: t,
        children: [
            (0, s.jsx)("div", { className: ec.YL }),
            (0, s.jsx)(
                el.A,
                {
                    fallbackImage: n
                        ? "https://cdn.discordapp.com/assets/content/21a8558f1bce9743f99774ee1247a18908a35222409835448accf90a8b4e2fd8.png"
                        : "https://cdn.discordapp.com/assets/content/f91111a24ca4c59e87a462e8a3523938628e03e3723c31e5681991a07b0acf48.png",
                    children: (0, s.jsx)("source", { src: r }),
                },
                r,
            ),
        ],
    });
}
var eu = i(568548),
    em = i(573650),
    eg = i(149971),
    eT = i(210273),
    eE = i(508155),
    e_ = i(912510),
    eh = i(381881);
function ep(e) {
    let { tier: t, isActive: i } = e,
        n = t === et.TVA.TIER_1,
        r = t === et.TVA.TIER_3,
        a = t === et.TVA.TIER_1 ? eu.v : t === et.TVA.TIER_2 ? em.w : eg.H;
    return (0, s.jsxs)("div", {
        className: eh.MY,
        children: [
            (0, s.jsx)("div", { className: L()(eh.hr, { [eh.ti]: i, [eh.YO]: !i, [eh.JQ]: n, [eh.Uz]: r }) }),
            (0, s.jsx)("div", {
                className: L()(eh.Zj, {
                    [eh.jv]: i,
                    [eh.ip]: t === et.TVA.TIER_1,
                    [eh.p3]: t === et.TVA.TIER_2,
                    [eh.wF]: t === et.TVA.TIER_3,
                }),
                children: (0, s.jsx)(a, { alt: "", ariaHidden: !0, size: 24 }),
            }),
        ],
    });
}
function ef(e) {
    let { guild: t, definition: i } = e,
        { tier: n, perks: r } = i,
        a = t.premiumTier >= n,
        l = et.M2T[n];
    return (0, s.jsxs)("div", {
        className: L()(eh.Nr, { [eh.Bm]: a, [eh.c]: !a }),
        children: [
            (0, s.jsx)(ep, { tier: n, isActive: a }),
            (0, s.jsxs)("div", {
                className: eh.zI,
                children: [
                    (0, s.jsxs)("div", {
                        className: eh.$h,
                        children: [
                            (0, s.jsx)(O.D, {
                                className: L()(eh.JJ, { [eh.eX]: !a }),
                                variant: "heading-xl/semibold",
                                color: a ? "text-strong" : void 0,
                                children: $.intl.string(
                                    n === et.TVA.TIER_1 ? $.t.nzXtaS : n === et.TVA.TIER_2 ? $.t["h33/uW"] : $.t.BfF6ED,
                                ),
                            }),
                            (0, s.jsxs)("div", {
                                className: eh.yC,
                                children: [
                                    (0, s.jsx)(D.BoostGemIcon, { size: "xs", color: "currentColor" }),
                                    (0, s.jsx)(R.E, {
                                        variant: "body-md/medium",
                                        children: $.intl.format($.t["pob/cL"], { subscriptions: l }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: eh.PJ,
                        children: [
                            r.slice(0, 4).map((e, t) => {
                                if (null != e.predicate && !e.predicate()) return null;
                                let i = (0, eT.X)(e.perkIcon);
                                return (0, s.jsxs)(
                                    "div",
                                    {
                                        className: L()(eh.bK, { [eh.o]: !a }),
                                        children: [
                                            (0, s.jsx)(i, {
                                                className: eh.kf,
                                                color: a ? "var(--text-default)" : "currentColor",
                                                size: "sm",
                                            }),
                                            (0, s.jsx)(R.E, {
                                                variant: "body-md/medium",
                                                color: a ? "text-default" : void 0,
                                                children: e.getCopy(),
                                            }),
                                        ],
                                    },
                                    t,
                                );
                            }),
                            (0, s.jsx)(R.E, {
                                className: eh.wx,
                                variant: "body-md/medium",
                                children: $.intl.string(e_.default.nIj3LZ),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function eA(e) {
    let { guild: t, className: i } = e;
    return (0, s.jsx)("div", {
        className: L()(eh.iE, i),
        children: eE.t.map((e) => (0, s.jsx)(ef, { guild: t, definition: e }, e.tier)),
    });
}
var eI = i(156150),
    eS = i(172218),
    ex = i(717421),
    ev = i(828334),
    eR = i(628284),
    eN = i(805251),
    eb = i(775602),
    ej = i(533993),
    eG = i(363487);
i(321073);
var eC = i(512750),
    ey = i(948134);
i(628049);
var eM = i(568065),
    eU = i(53776);
let eP =
        "https://cdn.discordapp.com/assets/content/2b844e74bd90a5e0ccb408b039a4915f295d8b9c192c823a4afc69c1fc3604a2.png",
    eV = new Set([...Array.from(eM.aH), ...Array.from(eM.m_), eC.FB, eC.d0]);
var eL = i(998418),
    eO = i(828162);
i(667532);
var eD = i(975571),
    ek = i(658937);
function ew(e) {
    let {
            guildId: t,
            activeStatus: i,
            title: a,
            description: c,
            cost: u,
            costDecorator: m,
            staticImageUrl: g,
            animatedImageUrl: T,
            powerup: E,
            badge: _,
            onClose: h,
        } = e,
        { analyticsLocations: p } = (0, o.Ay)(),
        f = i !== eM.b_.INACTIVE,
        A = (0, eG.A)(t),
        I = (0, r.bG)([eb.Ay], () => eb.Ay.useReducedMotion),
        S = n.useRef(null),
        [x, v] = n.useState(!1),
        [N, b] = n.useState(!1),
        [j, G] = n.useState(!1),
        C = N || j,
        y = n.useCallback(() => {
            let e = d.A.getGuild(t);
            null != e &&
                (0, Y.g)({
                    analyticsLocation: {
                        page: et.liQ.GUILD_POWERUPS_MARKETING,
                        section: et.JJy.GUILD_POWERUPS_MARKETING_PERKS_SECTION,
                    },
                    numberOfBoostsToAdd: 1,
                    analyticsLocations: p,
                    guild: e,
                });
        }, [t, p]),
        M = n.useCallback(() => {
            (h(), (0, eO.A)(t, l.A.GUILD_POWERUPS_MARKETING, E.skuId));
        }, [t, E.skuId, h]),
        U = { tension: 400, friction: 30 },
        P = (0, ex.z)({ scale: C ? 0.85 : 1, y: C ? -32 : 0, config: U }),
        V = (0, ex.z)({ scale: C ? 0.7 : 1, y: C ? -35 : 0, config: U }),
        B = (0, ex.z)({ y: C ? -32 : 0, config: U }),
        z = (0, ex.z)({ opacity: +!!C, transform: C ? "translateY(0)" : "translateY(16px)", config: U }),
        F = n.useCallback((e) => {
            e && v(!0);
        }, []),
        H = n.useCallback(() => {
            G(!0);
        }, []),
        Q = n.useCallback((e) => {
            let t = e.relatedTarget;
            (null != t && e.currentTarget.contains(t)) || G(!1);
        }, []),
        W = (0, eS.K)(F),
        K = "0" === E.skuId;
    return (0, s.jsxs)("div", {
        className: L()(ek.Nr, { [ek.fM]: x }),
        onFocus: H,
        onBlur: Q,
        onMouseEnter: () => b(!0),
        onMouseLeave: () => b(!1),
        children: [
            (0, s.jsx)("div", { className: ek.sL, ref: W }),
            (0, s.jsx)("div", {
                className: ek.kQ,
                children: K
                    ? (0, s.jsx)(eI.animated.div, {
                          className: ek.bm,
                          style: { transform: (0, eI.to)([V.scale, V.y], (e, t) => `scale(${e}) translateY(${t}px)`) },
                          children: (0, s.jsx)(ev.E, {
                              withReducedMotion: "halt",
                              eventTargetRef: S,
                              fit: "contain",
                              className: ek.Sq,
                              stateMachine: "SM_Main_Int",
                          }),
                      })
                    : (0, s.jsx)(eI.animated.img, {
                          className: ek.bm,
                          src: C && null != T && "" !== T && !I ? T : g,
                          alt: "",
                          style: { transform: (0, eI.to)([P.scale, P.y], (e, t) => `scale(${e}) translateY(${t}px)`) },
                      }),
            }),
            (0, s.jsxs)(eI.animated.div, {
                style: { ...B, transform: B.y.to((e) => `translateY(${e}px)`) },
                className: ek.Qs,
                children: [
                    (0, s.jsxs)("div", {
                        className: ek.P_,
                        children: [
                            (0, s.jsx)(O.D, { className: ek.DD, variant: "heading-lg/semibold", children: a }),
                            (0, s.jsx)(R.E, { className: ek.h_, variant: "body-md/medium", children: c }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: ek.jp,
                        children: [
                            (0, s.jsxs)("div", {
                                className: ek.qS,
                                children: [
                                    (0, s.jsx)(D.BoostGemIcon, {
                                        size: "xs",
                                        color: k.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH,
                                    }),
                                    (0, s.jsx)(R.E, {
                                        className: ek.Vv,
                                        variant: "body-sm/semibold",
                                        children: $.intl.formatToPlainString(
                                            null != m ? eU.default["G/aTXi"] : eU.default.r9pa9K,
                                            { boostCount: u },
                                        ),
                                    }),
                                ],
                            }),
                            f &&
                                (0, s.jsxs)("div", {
                                    className: L()(ek.qS, ek.nt),
                                    children: [
                                        (0, s.jsx)(eR.CircleCheckIcon, { size: "xs", color: "currentColor" }),
                                        (0, s.jsx)(R.E, {
                                            className: ek.nt,
                                            variant: "body-sm/semibold",
                                            children: $.intl.string($.t.pCMkDb),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)(eI.animated.div, {
                style: z,
                className: ek.NC,
                children: [
                    (0, s.jsx)("div", {
                        className: ek.x6,
                        children: (0, s.jsx)(w.$, {
                            variant: "primary",
                            text: $.intl.string($.t.oPAx73),
                            onClick: y,
                            fullWidth: !0,
                        }),
                    }),
                    A &&
                        (0, s.jsx)("div", {
                            className: ek.x6,
                            children: (0, s.jsx)(w.$, {
                                variant: "secondary",
                                text: $.intl.string($.t.GoCQxU),
                                onClick: M,
                                fullWidth: !0,
                            }),
                        }),
                ],
            }),
            "new" === _ &&
                (0, s.jsx)("div", {
                    className: ek.AP,
                    children: (0, s.jsx)(eN.E, { type: "new", variant: "primary" }),
                }),
            "beta" === _ &&
                (0, s.jsx)("div", {
                    className: ek.AP,
                    children: (0, s.jsx)(eN.E, { type: "beta", variant: "primary" }),
                }),
        ],
    });
}
function eB(e) {
    let { guildId: t, powerup: i, costDecorator: n, badge: r, onClose: a } = e,
        l = (0, eL.Ay)(t, i).type;
    return (0, s.jsx)(ew, {
        guildId: t,
        activeStatus: l,
        title: i.title,
        description: i.description,
        cost: i.cost,
        staticImageUrl: i.staticImageUrl,
        animatedImageUrl: i.animatedImageUrl,
        powerup: i,
        costDecorator: n,
        badge: r,
        onClose: a,
    });
}
let ez = new Map([["0", "+"]]);
function eF(e) {
    var t;
    let i,
        a,
        { guild: l, onClose: o, ref: c } = e;
    n.useEffect(() => {
        (S.A.shouldFetchCatalogForGuild(l.id) && (0, ej.AK)(l.id),
            S.A.shouldFetchPowerupsForGuild(l.id) && (0, ej.Xd)(l.id));
    }, [l.id]);
    let d = (function (e) {
        let t = [...e].reverse(),
            i = t.findIndex((e) => e.skuId === eC.d0);
        if (i > 0) {
            let [e] = t.splice(i, 1);
            t.unshift(e);
        }
        let s = t.findIndex((e) => "0" === e.skuId);
        if (-1 !== s && s !== t.length - 1) {
            let [e] = t.splice(s, 1);
            t.push(e);
        }
        return t;
    })(
        ((t = l.id),
        (i = (0, r.bG)([S.A], () => S.A.getStateForGuild(t)?.powerupCatalog?.[eM.o9.PERK])),
        (a = (function (e) {
            let t = (0, A.C$)(e, "useGameServerPerk"),
                i = (0, r.bG)([I.A], () => I.A.getLowestGameCostForGuild(e)),
                { gameName: s, gameName2: a } = (0, ey.A)();
            return n.useMemo(
                () =>
                    t && null != i
                        ? {
                              skuId: "0",
                              title: $.intl.string(eU.default["B3OfL/"]),
                              description: $.intl.format(eU.default["+UqyGU"], { gameName: s, gameName2: a }),
                              cost: i,
                              dependencies: [],
                              type: eM.o9.PERK,
                              animatedImageUrl: eP,
                              staticImageUrl: eP,
                          }
                        : null,
                [t, i, s, a],
            );
        })(t)),
        n.useMemo(() => {
            let e = [...(i ?? [])];
            return (null != a && e.push(a), e.filter((e) => !eV.has(e.skuId)));
        }, [i, a]) ?? []),
    ).slice(0, 6);
    return 0 === d.length
        ? null
        : (0, s.jsxs)("div", {
              ref: c,
              className: ek.iE,
              children: [
                  (0, s.jsxs)("div", {
                      className: ek.ND,
                      children: [
                          (0, s.jsx)(O.D, {
                              className: ek.R_,
                              variant: "heading-xxl/semibold",
                              children: $.intl.string(e_.default.wjI18Q),
                          }),
                          (0, s.jsx)(R.E, {
                              className: ek.fV,
                              variant: "body-md/medium",
                              children: $.intl.format(e_.default.S562fn, {
                                  helpDeskArticle: eD.A.getArticleURL(et.MVz.GUILD_BOOSTING_FAQ),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: ek.vY,
                      children: d.map((e) =>
                          (0, s.jsx)(
                              eB,
                              {
                                  guildId: l.id,
                                  powerup: e,
                                  costDecorator: ez.get(e.skuId),
                                  badge: eM.ys[e.skuId],
                                  onClose: o,
                              },
                              `perk-card-${e.skuId}`,
                          ),
                      ),
                  }),
              ],
          });
}
eF.displayName = "GuildBoostingMarketingPerkCards";
var eH = i(527113),
    eQ = i(862482),
    eW = i(721923),
    eK = i(430815);
let eY = function (e) {
    let { closeLayer: t, guild: i, isVisible: r } = e,
        a = n.useRef(null),
        l = X(),
        o = (0, ex.z)({
            transform: r ? "translateY(-100%)" : "translateY(0%)",
            config: { tension: 120, friction: 12 },
        });
    return (0, s.jsx)(eI.animated.div, {
        className: eK.iE,
        style: o,
        children: (0, s.jsx)("div", {
            ref: a,
            className: eK.iJ,
            children: (0, s.jsxs)(E.xp, {
                containerRef: a,
                children: [
                    (0, s.jsxs)("div", {
                        className: eK.OA,
                        children: [
                            (0, s.jsx)(z.Ay, { className: eK.$f, guild: i, size: z.Ay.Sizes.SMALL }),
                            (0, s.jsx)(R.E, { className: eK.J5, variant: "body-md/semibold", children: i.name }),
                        ],
                    }),
                    l
                        ? (0, s.jsx)(ee, {
                              analyticsLocation: {
                                  page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                  section: et.JJy.PREMIUM_GUILD_USER_MODAL_FLOATING_CTA_BAR,
                                  object: et.ZSU.BUTTON_CTA,
                                  objectType: et.btD.BUY,
                              },
                          })
                        : (0, s.jsx)(eW.A, {
                              className: eK.lI,
                              guild: i,
                              analyticsLocation: {
                                  page: et.liQ.PREMIUM_GUILD_USER_MODAL,
                                  section: et.JJy.PREMIUM_GUILD_USER_MODAL_FLOATING_CTA_BAR,
                                  object: et.ZSU.BUTTON_CTA,
                                  objectType: et.btD.BUY,
                              },
                              closeLayer: t,
                              pauseAnimation: !r,
                              size: eQ.$n.Sizes.SMALL,
                              useExpressiveButton: !0,
                          }),
                ],
            }),
        }),
    });
};
var eJ = i(192308),
    eZ = i(65154),
    eq = i(149881),
    e$ = i(519636);
function eX(e) {
    let { guild: t, analyticsLocation: r, videoPlacement: a, sourceAnalyticsLocations: l } = e,
        o = n.useCallback(() => {
            (0, eJ.mM)(async () => {
                let { default: e } = await Promise.all([
                    i.e(985768),
                    i.e(476662),
                    i.e(447505),
                    i.e(188259),
                    i.e(253044),
                    i.e(311913),
                    i.e(799075),
                    i.e(734818),
                    i.e(936090),
                    i.e(601031),
                    i.e(474172),
                    i.e(363269),
                    i.e(110116),
                    i.e(490028),
                    i.e(809915),
                    i.e(133179),
                    i.e(489218),
                    i.e(55348),
                    i.e(967288),
                    i.e(912875),
                    i.e(170653),
                    i.e(146733),
                    i.e(398793),
                    i.e(592731),
                    i.e(53374),
                    i.e(56021),
                    i.e(791154),
                    i.e(817852),
                    i.e(614784),
                    i.e(384498),
                    i.e(271244),
                    i.e(912773),
                    i.e(138048),
                    i.e(280371),
                    i.e(25829),
                ]).then(i.bind(i, 235780));
                return (i) =>
                    (0, s.jsx)(e, {
                        ...i,
                        guildId: t.id,
                        analyticsLocation: r,
                        videoPlacement: a,
                        sourceAnalyticsLocations: l,
                    });
            });
        }, [r, t.id, l, a]);
    return (0, s.jsxs)(_.D, {
        className: eq.kL,
        onClick: o,
        "aria-label": $.intl.string(e_.default["103aY+"]),
        children: [
            (0, s.jsx)("img", { alt: "", className: eq.xn, src: e$.A }),
            (0, s.jsx)("div", { className: eq.Lw }),
            (0, s.jsx)("div", {
                className: eq.Rr,
                children: (0, s.jsx)(eZ.CirclePlayIcon, { size: "custom", width: 76, height: 76, color: "white" }),
            }),
        ],
    });
}
function e0(e) {
    let { analyticsLocation: t, guild: i, onClose: a, scrollToPowerupCards: l } = e,
        [c, d] = n.useState(!0),
        u = n.useRef(!1),
        { analyticsLocations: g } = (0, o.Ay)(),
        x = n.useRef(null),
        v = n.useRef(null),
        R = n.useRef(null),
        N = n.useRef(null),
        b = n.useCallback(() => {
            a?.();
        }, [a]),
        j = n.useCallback(() => {
            null != R.current &&
                null != v.current &&
                v.current.scrollIntoViewNode({ node: R.current, animate: !0, shouldScrollToStart: !0 });
        }, []),
        G = n.useCallback(
            (e) => {
                e &&
                    !u.current &&
                    (m.default.track(et.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                        type: et.liQ.PREMIUM_GUILD_USER_MODAL,
                        location_stack: g,
                        location_section: t.section,
                        location_object: t.object,
                        guild_id: i.id,
                    }),
                    (u.current = !0));
            },
            [t, g, i.id],
        );
    n.useEffect(() => {
        m.default.track(et.HAw.OPEN_MODAL, {
            type: et.liQ.PREMIUM_GUILD_USER_MODAL,
            location_stack: g,
            location_section: t.section,
            location_object: t.object,
            guild_id: i.id,
        });
    }, [i.id, t, g]);
    let C = (0, A.C$)(i.id, "GuildBoostingMarketingRefresh"),
        y = (0, r.bG)([I.A], () => I.A.shouldFetchCatalogForGuild(i.id));
    n.useEffect(() => {
        C && y && (0, f.z9)(i.id);
    }, [i.id, C, y]);
    let M = (0, r.bG)([S.A], () => S.A.hasFetchedPowerupCatalog(i.id));
    return (
        n.useEffect(() => {
            if (l && M) {
                let e = setTimeout(() => {
                    j();
                }, 100);
                return () => clearTimeout(e);
            }
        }, [l, j, M]),
        (0, s.jsxs)(s.Fragment, {
            children: [
                null != a &&
                    (0, s.jsx)("div", {
                        ref: N,
                        className: ec.Yk,
                        children: (0, s.jsx)(E.xp, {
                            containerRef: N,
                            children: (0, s.jsx)(_.D, {
                                className: ec.b,
                                onClick: b,
                                "aria-label": $.intl.string($.t.cpT0Cq),
                                children: (0, s.jsx)(h.XSmallIcon, { size: "md", color: "currentColor" }),
                            }),
                        }),
                    }),
                (0, s.jsxs)(p.Gt, {
                    ref: v,
                    className: ec.XG,
                    children: [
                        (0, s.jsxs)("div", {
                            className: ec.wx,
                            children: [
                                (0, s.jsx)(ed, { className: ec.y2 }),
                                (0, s.jsxs)("div", {
                                    className: ec.AZ,
                                    children: [
                                        (0, s.jsx)(es, {
                                            guild: i,
                                            closeLayer: b,
                                            onCtaVisibilityChange: d,
                                            className: ec.Oh,
                                        }),
                                        (0, s.jsx)(U, {}),
                                        (0, s.jsx)(eX, {
                                            guild: i,
                                            analyticsLocation: t,
                                            videoPlacement: "top",
                                            sourceAnalyticsLocations: g,
                                        }),
                                        (0, s.jsx)(eA, { guild: i }),
                                    ],
                                }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: ec.uE,
                            children: (0, s.jsx)(eF, { ref: R, guild: e.guild, onClose: b }),
                        }),
                        (0, s.jsx)("div", {
                            className: ec.o6,
                            children: (0, s.jsxs)("div", {
                                className: ec.y$,
                                children: [
                                    (0, s.jsx)(eH.A, { className: ec.Q, guild: i }),
                                    (0, s.jsx)(P.A, {}),
                                    (0, s.jsx)(en.A, {}),
                                ],
                            }),
                        }),
                        (0, s.jsx)(T.L, {
                            innerRef: x,
                            onChange: G,
                            children: (0, s.jsx)("div", { ref: x, className: ec.mR }),
                        }),
                    ],
                }),
                (0, s.jsx)(eY, { guild: i, isVisible: !c, closeLayer: b }),
            ],
        })
    );
}
function e1(e) {
    let { guildId: t, close: i, location: c, registerDismissModalHandler: g, scrollToPowerupCards: T } = e,
        E = (0, r.bG)([u.default], () => u.default.getCurrentUser()),
        _ = (0, r.bG)([d.A], () => d.A.getGuild(t), [t]),
        h = (0, a.A)(() => Date.now()),
        { analyticsLocations: p } = (0, o.Ay)(l.A.BOOSTED_GUILD_PERKS_MODAL),
        f = _?.id,
        A = n.useCallback(() => {
            (i(),
                null != f &&
                    m.default.track(et.HAw.MODAL_DISMISSED, {
                        type: et.liQ.PREMIUM_GUILD_USER_MODAL,
                        location_stack: p,
                        location_section: c.section,
                        location_object: c.object,
                        guild_id: f,
                        duration_open_ms: Date.now() - h,
                    }));
        }, [p, h, c.object, c.section, i, f]);
    return (n.useLayoutEffect(() => {
        g?.(A);
    }, [A, g]),
    null == E || null == _)
        ? null
        : (0, s.jsx)(o.f5, {
              value: p,
              children: (0, s.jsx)(e0, { analyticsLocation: c, onClose: A, guild: _, scrollToPowerupCards: T }),
          });
}
function e2(e) {
    let { guildId: t, location: i, scrollToPowerupCards: n } = e,
        r = { current: null };
    (0, c.B8)(
        (e) => {
            let { closeLayer: a } = e;
            return (
                null == r.current && (r.current = a),
                (0, s.jsx)(e1, {
                    close: a,
                    guildId: t,
                    location: i,
                    registerDismissModalHandler: (e) => {
                        r.current = e;
                    },
                    scrollToPowerupCards: n,
                })
            );
        },
        {
            layerKey: "BoostedGuildPerksModalConnected",
            onEscape: () =>
                g._.hasSubscribers(et.jej.MODAL_CLOSE)
                    ? (g._.dispatch(et.jej.MODAL_CLOSE), !0)
                    : null != r.current && (r.current(), !0),
        },
    );
}
