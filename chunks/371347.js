i.d(t, { K4: () => eK });
var s = i(477900),
    l = i(582128),
    n = i(855986),
    a = i(444927),
    r = i(793574),
    c = i(688810),
    o = i(361158),
    d = i(71393),
    u = i(287809),
    m = i(129230),
    g = i(203982),
    T = i(831259),
    x = i(559106),
    h = i(939249),
    f = i(789645),
    j = i(516521),
    A = i(645619),
    b = i(517352),
    I = i(406810),
    p = i(834730),
    N = i(28863),
    E = i(641436),
    _ = i(807098),
    v = i(637706),
    R = i(788883),
    y = i(7667),
    S = i(990854);
function V() {
    let e = (0, E.uF)(b.oW.GUILD_BOOST_MARKETING_PAGE_BANNER),
        t = (0, _.T)(e?.surface.asset),
        { countdownText: i, terms: l } = (0, y.A)(e?.promotionId ?? "");
    if (null == e) return null;
    let { surface: n, id: a, promotionId: r, componentType: c } = e,
        o = (0, v.C)(n.helpArticle, ""),
        d = [n.body, l].filter((e) => "" !== e).join(" ");
    return (0, s.jsxs)("div", {
        className: S.kL,
        children: [
            (0, s.jsx)(R.A, { componentType: c, componentId: a, promotionId: r }),
            null != t && "" !== t && (0, s.jsx)("img", { src: t, className: S.LY, alt: "" }),
            (0, s.jsxs)("div", {
                className: S.er,
                children: [
                    null != i &&
                        (0, s.jsxs)("div", {
                            className: S.qW,
                            children: [
                                (0, s.jsx)(I.ClockIcon, {
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: "currentColor",
                                    className: S.y,
                                }),
                                (0, s.jsx)(p.E, { variant: "body-xs/semibold", color: "text-default", children: i }),
                            ],
                        }),
                    (0, s.jsxs)("div", {
                        children: [
                            (0, s.jsx)(p.E, { variant: "body-md/semibold", color: "text-default", children: n.header }),
                            (0, s.jsxs)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-default",
                                children: [
                                    d,
                                    null != o &&
                                        (0, s.jsxs)(s.Fragment, {
                                            children: [
                                                "" !== d && " ",
                                                (0, s.jsx)(N.Anchor, {
                                                    className: S.nf,
                                                    href: o.url,
                                                    children: o.linkText,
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
var U = i(414184),
    M = i(503698),
    P = i.n(M),
    C = i(534514),
    L = i(104510),
    G = i(646514),
    D = i(43990),
    k = i(597770),
    O = i(682163),
    w = i(778705),
    z = i(864310),
    B = i(338548),
    Q = i(178368),
    F = i(927578),
    H = i(987144),
    J = i(363075),
    Z = i(19399),
    Y = i(682901),
    K = i(146587);
function W() {
    let e = (0, J.r6)(),
        t = (0, n.bG)([u.default], () => u.default.getCurrentUser()?.isPremiumGroupMember() === !0);
    return e && !t;
}
function $(e) {
    let { analyticsLocation: t } = e,
        { analyticsLocations: i } = (0, c.Ay)();
    return (0, s.jsx)(D.$, {
        variant: "expressive",
        text: K.intl.string(K.t.zpi5pg),
        onClick: function () {
            (0, Z.A)({ subscriptionTier: Y.pe.TIER_2, analyticsLocations: i, analyticsObject: t });
        },
    });
}
var q = i(652215),
    X = i(673555);
let ee = function (e) {
    let { className: t, closeLayer: i, guild: a, onCtaVisibilityChange: r } = e,
        o = l.useRef(null),
        d = (0, n.bG)([u.default], () => u.default.getCurrentUser()),
        m = (0, n.bG)([Q.A], () => Q.A.boostSlots),
        g = d?.isPremiumGroupMember(),
        { analyticsLocations: x } = (0, c.Ay)(),
        [h, f] = l.useState(!1),
        j = W(),
        A = l.useMemo(
            () =>
                Object.keys(m).filter((e) => {
                    let t = m[e];
                    return null != t.premiumGuildSubscription && t.premiumGuildSubscription.guildId === a.id;
                }).length,
            [m, a.id],
        ),
        b = (0, z.A)(e.guild.id).total;
    return (0, s.jsxs)("div", {
        className: P()(X.kL, t),
        children: [
            (0, s.jsxs)("div", {
                className: X.$R,
                children: [
                    (0, s.jsx)(O.Ay, { className: X.$f, guild: a, size: O.Ay.Sizes.LARGER, iconSize: 70, active: !0 }),
                    (0, s.jsxs)("div", {
                        className: X.CR,
                        children: [
                            (0, s.jsx)(C.D, { className: X.J5, variant: "heading-lg/semibold", children: a.name }),
                            (0, s.jsxs)("div", {
                                className: X.SJ,
                                children: [
                                    (0, s.jsx)(L.BoostGemIcon, {
                                        color:
                                            b > 0 ? G.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH : "currentColor",
                                        className: P()(X.Me, { [X.S3]: b > 0 }),
                                    }),
                                    (0, s.jsx)(p.E, {
                                        className: X.n,
                                        variant: "body-md/semibold",
                                        children: K.intl.format(K.t["pob/cL"], { subscriptions: b }),
                                    }),
                                ],
                            }),
                            A > 0
                                ? (0, s.jsx)(p.E, {
                                      className: X.EV,
                                      variant: "body-sm/normal",
                                      children: K.intl.format(K.t.Jeto2u, { numSubscriptions: A }),
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: X.mY,
                children: [
                    (0, s.jsx)("h1", { className: X.R_, children: K.intl.string(K.t.N4sqzL) }),
                    g ? (0, s.jsx)(B.A, { alwaysWhite: !0 }) : null,
                    (0, s.jsxs)("div", {
                        className: X.Sq,
                        children: [
                            (0, s.jsx)(T.L, {
                                innerRef: o,
                                onChange: r,
                                threshold: 0.9,
                                children: (0, s.jsx)("div", {
                                    ref: o,
                                    className: X.dp,
                                    children: j
                                        ? (0, s.jsx)($, {
                                              analyticsLocation: {
                                                  page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: q.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: q.ZSU.BUTTON_CTA,
                                                  objectType: q.btD.BUY,
                                              },
                                          })
                                        : (0, s.jsx)(D.$, {
                                              variant: "expressive",
                                              size: "md",
                                              icon: L.BoostGemIcon,
                                              text: K.intl.string(K.t.gKmQ1G),
                                              onClick: async function () {
                                                  (f(!0),
                                                      await (0, H.g)({
                                                          analyticsLocations: x,
                                                          analyticsLocation: {
                                                              page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                                              section: q.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                              object: q.ZSU.BUTTON_CTA,
                                                              objectType: q.btD.BUY,
                                                          },
                                                          guild: a,
                                                          closeLayer: i,
                                                      }),
                                                      f(!1));
                                              },
                                              loading: h,
                                              disabled: g,
                                          }),
                                }),
                            }),
                            F.Ay.hasFreeBoosts(d) || F.Ay.isPremium(d, Y.PremiumTypes.TIER_2)
                                ? (0, s.jsx)(D.$, {
                                      variant: "secondary",
                                      size: "md",
                                      icon: k.GiftIcon,
                                      text: K.intl.string(K.t["8MYSQw"]),
                                      onClick: function () {
                                          (0, w.A)({
                                              subscriptionTier: Y.pe.TIER_2,
                                              isGift: !0,
                                              analyticsLocations: x,
                                              analyticsObject: {
                                                  page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: q.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: q.ZSU.BUTTON_ICON,
                                                  objectType: q.btD.GIFT,
                                              },
                                              onClose: (e) => e && i(),
                                          });
                                      },
                                  })
                                : (0, s.jsx)(D.$, {
                                      variant: "secondary",
                                      size: "md",
                                      text: K.intl.string(K.t.Q43TvC),
                                      onClick: function () {
                                          (0, w.A)({
                                              initialPlanId: null,
                                              subscriptionTier: Y.pe.TIER_2,
                                              analyticsLocations: x,
                                              analyticsObject: {
                                                  page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                                  section: q.JJy.PREMIUM_GUILD_USER_MODAL_CTA_BAR,
                                                  object: q.ZSU.BUTTON_ICON,
                                                  objectType: q.btD.BUY,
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
var et = i(232122),
    ei = i(366010),
    es = i(736653),
    el = i(303136),
    en = i(676279),
    ea = i(432528);
function er(e) {
    let { className: t } = e,
        i = (0, es.Ay)(),
        l = (0, ei.q)(i),
        n = (0, en.TM)()
            ? l
                ? "https://cdn.discordapp.com/assets/content/8890fba87ecb3f990dce6db1bacdad17315a2cffe4d7283344081eee03d8cc56.mp4"
                : "https://cdn.discordapp.com/assets/content/6aea381b0f52d09809a9f8d67b0af01fb94b2646164361e321652beed97cf2ec.mp4"
            : l
              ? "https://cdn.discordapp.com/assets/content/efb7e2ce9b9536e7e9fffdc31d66f89a6035f8f6168afa555fa3fccc34b1977d.webm"
              : "https://cdn.discordapp.com/assets/content/aedb1f458fe4c95624bfe88e0486722d0b6ccc8dfcf0e9878f04d8431252be44.webm";
    return (0, s.jsxs)("div", {
        className: t,
        children: [
            (0, s.jsx)("div", { className: ea.YL }),
            (0, s.jsx)(
                el.A,
                {
                    fallbackImage: l
                        ? "https://cdn.discordapp.com/assets/content/21a8558f1bce9743f99774ee1247a18908a35222409835448accf90a8b4e2fd8.png"
                        : "https://cdn.discordapp.com/assets/content/f91111a24ca4c59e87a462e8a3523938628e03e3723c31e5681991a07b0acf48.png",
                    children: (0, s.jsx)("source", { src: n }),
                },
                n,
            ),
        ],
    });
}
var ec = i(568548),
    eo = i(573650),
    ed = i(149971),
    eu = i(210273),
    em = i(508155),
    eg = i(990506),
    eT = i(381881);
function ex(e) {
    let { tier: t, isActive: i } = e,
        l = t === q.TVA.TIER_1,
        n = t === q.TVA.TIER_3,
        a = t === q.TVA.TIER_1 ? ec.v : t === q.TVA.TIER_2 ? eo.w : ed.H;
    return (0, s.jsxs)("div", {
        className: eT.MY,
        children: [
            (0, s.jsx)("div", { className: P()(eT.hr, { [eT.ti]: i, [eT.YO]: !i, [eT.JQ]: l, [eT.Uz]: n }) }),
            (0, s.jsx)("div", {
                className: P()(eT.Zj, {
                    [eT.jv]: i,
                    [eT.ip]: t === q.TVA.TIER_1,
                    [eT.p3]: t === q.TVA.TIER_2,
                    [eT.wF]: t === q.TVA.TIER_3,
                }),
                children: (0, s.jsx)(a, { alt: "", ariaHidden: !0, size: 24 }),
            }),
        ],
    });
}
function eh(e) {
    let { guild: t, definition: i } = e,
        { tier: l, perks: n } = i,
        a = t.premiumTier >= l,
        r = q.M2T[l];
    return (0, s.jsxs)("div", {
        className: P()(eT.Nr, { [eT.Bm]: a, [eT.c]: !a }),
        children: [
            (0, s.jsx)(ex, { tier: l, isActive: a }),
            (0, s.jsxs)("div", {
                className: eT.zI,
                children: [
                    (0, s.jsxs)("div", {
                        className: eT.$h,
                        children: [
                            (0, s.jsx)(C.D, {
                                className: P()(eT.JJ, { [eT.eX]: !a }),
                                variant: "heading-xl/semibold",
                                color: a ? "text-strong" : void 0,
                                children: K.intl.string(
                                    l === q.TVA.TIER_1 ? K.t.nzXtaS : l === q.TVA.TIER_2 ? K.t["h33/uW"] : K.t.BfF6ED,
                                ),
                            }),
                            (0, s.jsxs)("div", {
                                className: eT.yC,
                                children: [
                                    (0, s.jsx)(L.BoostGemIcon, { size: "xs", color: "currentColor" }),
                                    (0, s.jsx)(p.E, {
                                        variant: "body-md/medium",
                                        children: K.intl.format(K.t["pob/cL"], { subscriptions: r }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: eT.PJ,
                        children: [
                            n.slice(0, 4).map((e, t) => {
                                if (null != e.predicate && !e.predicate()) return null;
                                let i = (0, eu.X)(e.perkIcon);
                                return (0, s.jsxs)(
                                    "div",
                                    {
                                        className: P()(eT.bK, { [eT.o]: !a }),
                                        children: [
                                            (0, s.jsx)(i, {
                                                className: eT.kf,
                                                color: a ? "var(--text-default)" : "currentColor",
                                                size: "sm",
                                            }),
                                            (0, s.jsx)(p.E, {
                                                variant: "body-md/medium",
                                                color: a ? "text-default" : void 0,
                                                children: e.getCopy(),
                                            }),
                                        ],
                                    },
                                    t,
                                );
                            }),
                            (0, s.jsx)(p.E, {
                                className: eT.wx,
                                variant: "body-md/medium",
                                children: K.intl.string(eg.default.nIj3LZ),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ef(e) {
    let { guild: t, className: i } = e;
    return (0, s.jsx)("div", {
        className: P()(eT.iE, i),
        children: em.t.map((e) => (0, s.jsx)(eh, { guild: t, definition: e }, e.tier)),
    });
}
var ej = i(575675),
    eA = i(172218),
    eb = i(717421),
    eI = i(628284),
    ep = i(805251),
    eN = i(775602),
    eE = i(533993),
    e_ = i(363487),
    ev = i(512750),
    eR = i(568065);
let ey = new Set([...Array.from(eR.aH), ...Array.from(eR.m_), ev.FB, ev.d0]);
var eS = i(998418),
    eV = i(828162);
i(667532);
var eU = i(975571),
    eM = i(428012),
    eP = i(658937);
function eC(e) {
    let {
            guildId: t,
            activeStatus: i,
            title: a,
            description: o,
            cost: u,
            staticImageUrl: m,
            animatedImageUrl: g,
            powerup: T,
            badge: x,
            onClose: h,
        } = e,
        { analyticsLocations: f } = (0, c.Ay)(),
        j = i !== eR.b_.INACTIVE,
        A = (0, e_.A)(t),
        b = (0, n.bG)([eN.Ay], () => eN.Ay.useReducedMotion),
        [I, N] = l.useState(!1),
        [E, _] = l.useState(!1),
        [v, R] = l.useState(!1),
        y = E || v,
        S = l.useCallback(() => {
            let e = d.A.getGuild(t);
            null != e &&
                (0, H.g)({
                    analyticsLocation: {
                        page: q.liQ.GUILD_POWERUPS_MARKETING,
                        section: q.JJy.GUILD_POWERUPS_MARKETING_PERKS_SECTION,
                    },
                    numberOfBoostsToAdd: 1,
                    analyticsLocations: f,
                    guild: e,
                });
        }, [t, f]),
        V = l.useCallback(() => {
            (h(), (0, eV.A)(t, r.A.GUILD_POWERUPS_MARKETING, T.skuId));
        }, [t, T.skuId, h]),
        U = { tension: 400, friction: 30 },
        M = (0, eb.z)({ scale: y ? 0.85 : 1, y: y ? -32 : 0, config: U }),
        k = (0, eb.z)({ y: y ? -32 : 0, config: U }),
        O = (0, eb.z)({ opacity: +!!y, transform: y ? "translateY(0)" : "translateY(16px)", config: U }),
        w = l.useCallback((e) => {
            e && N(!0);
        }, []),
        z = l.useCallback(() => {
            R(!0);
        }, []),
        B = l.useCallback((e) => {
            let t = e.relatedTarget;
            (null != t && e.currentTarget.contains(t)) || R(!1);
        }, []),
        Q = (0, eA.K)(w);
    return (0, s.jsxs)("div", {
        className: P()(eP.Nr, { [eP.fM]: I }),
        onFocus: z,
        onBlur: B,
        onMouseEnter: () => _(!0),
        onMouseLeave: () => _(!1),
        children: [
            (0, s.jsx)("div", { className: eP.sL, ref: Q }),
            (0, s.jsx)("div", {
                className: eP.kQ,
                children: (0, s.jsx)(ej.animated.img, {
                    className: eP.bm,
                    src: y && null != g && "" !== g && !b ? g : m,
                    alt: "",
                    style: { transform: (0, ej.to)([M.scale, M.y], (e, t) => `scale(${e}) translateY(${t}px)`) },
                }),
            }),
            (0, s.jsxs)(ej.animated.div, {
                style: { ...k, transform: k.y.to((e) => `translateY(${e}px)`) },
                className: eP.Qs,
                children: [
                    (0, s.jsxs)("div", {
                        className: eP.P_,
                        children: [
                            (0, s.jsx)(C.D, { className: eP.DD, variant: "heading-lg/semibold", children: a }),
                            (0, s.jsx)(p.E, { className: eP.h_, variant: "body-md/medium", children: o }),
                        ],
                    }),
                    (0, s.jsxs)("div", {
                        className: eP.jp,
                        children: [
                            (0, s.jsxs)("div", {
                                className: eP.qS,
                                children: [
                                    (0, s.jsx)(L.BoostGemIcon, {
                                        size: "xs",
                                        color: G.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH,
                                    }),
                                    (0, s.jsx)(p.E, {
                                        className: eP.Vv,
                                        variant: "body-sm/semibold",
                                        children: K.intl.formatToPlainString(eM.default.r9pa9K, { boostCount: u }),
                                    }),
                                ],
                            }),
                            j &&
                                (0, s.jsxs)("div", {
                                    className: P()(eP.qS, eP.nt),
                                    children: [
                                        (0, s.jsx)(eI.CircleCheckIcon, { size: "xs", color: "currentColor" }),
                                        (0, s.jsx)(p.E, {
                                            className: eP.nt,
                                            variant: "body-sm/semibold",
                                            children: K.intl.string(K.t.pCMkDb),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)(ej.animated.div, {
                style: O,
                className: eP.NC,
                children: [
                    (0, s.jsx)("div", {
                        className: eP.x6,
                        children: (0, s.jsx)(D.$, {
                            variant: "primary",
                            text: K.intl.string(K.t.oPAx73),
                            onClick: S,
                            fullWidth: !0,
                        }),
                    }),
                    A &&
                        (0, s.jsx)("div", {
                            className: eP.x6,
                            children: (0, s.jsx)(D.$, {
                                variant: "secondary",
                                text: K.intl.string(K.t.GoCQxU),
                                onClick: V,
                                fullWidth: !0,
                            }),
                        }),
                ],
            }),
            "new" === x &&
                (0, s.jsx)("div", {
                    className: eP.AP,
                    children: (0, s.jsx)(ep.E, { type: "new", variant: "primary" }),
                }),
            "beta" === x &&
                (0, s.jsx)("div", {
                    className: eP.AP,
                    children: (0, s.jsx)(ep.E, { type: "beta", variant: "primary" }),
                }),
        ],
    });
}
function eL(e) {
    let { guildId: t, powerup: i, badge: l, onClose: n } = e,
        a = (0, eS.Ay)(t, i).type;
    return (0, s.jsx)(eC, {
        guildId: t,
        activeStatus: a,
        title: i.title,
        description: i.description,
        cost: i.cost,
        staticImageUrl: i.staticImageUrl,
        animatedImageUrl: i.animatedImageUrl,
        powerup: i,
        badge: l,
        onClose: n,
    });
}
function eG(e) {
    var t;
    let i,
        { guild: a, onClose: r, ref: c } = e;
    l.useEffect(() => {
        (A.A.shouldFetchCatalogForGuild(a.id) && (0, eE.AK)(a.id),
            A.A.shouldFetchPowerupsForGuild(a.id) && (0, eE.Xd)(a.id));
    }, [a.id]);
    let o = (function (e) {
        let t = [...e].reverse(),
            i = t.findIndex((e) => e.skuId === ev.d0);
        if (i > 0) {
            let [e] = t.splice(i, 1);
            t.unshift(e);
        }
        return t;
    })(
        ((t = a.id),
        (i = (0, n.bG)([A.A], () => A.A.getStateForGuild(t)?.powerupCatalog?.[eR.o9.PERK])),
        l.useMemo(() => (i ?? []).filter((e) => !ey.has(e.skuId)), [i]) ?? []),
    ).slice(0, 6);
    return 0 === o.length
        ? null
        : (0, s.jsxs)("div", {
              ref: c,
              className: eP.iE,
              children: [
                  (0, s.jsxs)("div", {
                      className: eP.ND,
                      children: [
                          (0, s.jsx)(C.D, {
                              className: eP.R_,
                              variant: "heading-xxl/semibold",
                              children: K.intl.string(eg.default.wjI18Q),
                          }),
                          (0, s.jsx)(p.E, {
                              className: eP.fV,
                              variant: "body-md/medium",
                              children: K.intl.format(eg.default.S562fn, {
                                  helpDeskArticle: eU.A.getArticleURL(q.MVz.GUILD_BOOSTING_FAQ),
                              }),
                          }),
                      ],
                  }),
                  (0, s.jsx)("div", {
                      className: eP.vY,
                      children: o.map((e) =>
                          (0, s.jsx)(
                              eL,
                              { guildId: a.id, powerup: e, badge: eR.ys[e.skuId], onClose: r },
                              `perk-card-${e.skuId}`,
                          ),
                      ),
                  }),
              ],
          });
}
eG.displayName = "GuildBoostingMarketingPerkCards";
var eD = i(527113),
    ek = i(862482),
    eO = i(721923),
    ew = i(430815);
let ez = function (e) {
    let { closeLayer: t, guild: i, isVisible: n } = e,
        a = l.useRef(null),
        r = W(),
        c = (0, eb.z)({
            transform: n ? "translateY(-100%)" : "translateY(0%)",
            config: { tension: 120, friction: 12 },
        });
    return (0, s.jsx)(ej.animated.div, {
        className: ew.iE,
        style: c,
        children: (0, s.jsx)("div", {
            ref: a,
            className: ew.iJ,
            children: (0, s.jsxs)(x.xp, {
                containerRef: a,
                children: [
                    (0, s.jsxs)("div", {
                        className: ew.OA,
                        children: [
                            (0, s.jsx)(O.Ay, { className: ew.$f, guild: i, size: O.Ay.Sizes.SMALL }),
                            (0, s.jsx)(p.E, { className: ew.J5, variant: "body-md/semibold", children: i.name }),
                        ],
                    }),
                    r
                        ? (0, s.jsx)($, {
                              analyticsLocation: {
                                  page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                  section: q.JJy.PREMIUM_GUILD_USER_MODAL_FLOATING_CTA_BAR,
                                  object: q.ZSU.BUTTON_CTA,
                                  objectType: q.btD.BUY,
                              },
                          })
                        : (0, s.jsx)(eO.A, {
                              className: ew.lI,
                              guild: i,
                              analyticsLocation: {
                                  page: q.liQ.PREMIUM_GUILD_USER_MODAL,
                                  section: q.JJy.PREMIUM_GUILD_USER_MODAL_FLOATING_CTA_BAR,
                                  object: q.ZSU.BUTTON_CTA,
                                  objectType: q.btD.BUY,
                              },
                              closeLayer: t,
                              pauseAnimation: !n,
                              size: ek.$n.Sizes.SMALL,
                              useExpressiveButton: !0,
                          }),
                ],
            }),
        }),
    });
};
var eB = i(192308),
    eQ = i(65154),
    eF = i(149881),
    eH = i(519636);
function eJ(e) {
    let { guild: t, analyticsLocation: n, videoPlacement: a, sourceAnalyticsLocations: r } = e,
        c = l.useCallback(() => {
            (0, eB.mM)(async () => {
                let { default: e } = await Promise.all([
                    i.e(985768),
                    i.e(734818),
                    i.e(936090),
                    i.e(601031),
                    i.e(592731),
                    i.e(170653),
                    i.e(398793),
                    i.e(53374),
                    i.e(56021),
                    i.e(791154),
                    i.e(817852),
                    i.e(614784),
                    i.e(384498),
                    i.e(271244),
                    i.e(256001),
                    i.e(912773),
                    i.e(138048),
                    i.e(280371),
                    i.e(25829),
                ]).then(i.bind(i, 235780));
                return (i) =>
                    (0, s.jsx)(e, {
                        ...i,
                        guildId: t.id,
                        analyticsLocation: n,
                        videoPlacement: a,
                        sourceAnalyticsLocations: r,
                    });
            });
        }, [n, t.id, r, a]);
    return (0, s.jsxs)(h.D, {
        className: eF.kL,
        onClick: c,
        "aria-label": K.intl.string(eg.default["103aY+"]),
        children: [
            (0, s.jsx)("img", { alt: "", className: eF.xn, src: eH.A }),
            (0, s.jsx)("div", { className: eF.Lw }),
            (0, s.jsx)("div", {
                className: eF.Rr,
                children: (0, s.jsx)(eQ.CirclePlayIcon, { size: "custom", width: 76, height: 76, color: "white" }),
            }),
        ],
    });
}
function eZ(e) {
    let { analyticsLocation: t, guild: i, onClose: a, scrollToPowerupCards: r } = e,
        [o, d] = l.useState(!0),
        u = l.useRef(!1),
        { analyticsLocations: g } = (0, c.Ay)(),
        b = l.useRef(null),
        I = l.useRef(null),
        p = l.useRef(null),
        N = l.useRef(null),
        E = l.useCallback(() => {
            a?.();
        }, [a]),
        _ = l.useCallback(() => {
            null != p.current &&
                null != I.current &&
                I.current.scrollIntoViewNode({ node: p.current, animate: !0, shouldScrollToStart: !0 });
        }, []),
        v = l.useCallback(
            (e) => {
                e &&
                    !u.current &&
                    (m.default.track(q.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                        type: q.liQ.PREMIUM_GUILD_USER_MODAL,
                        location_stack: g,
                        location_section: t.section,
                        location_object: t.object,
                        guild_id: i.id,
                    }),
                    (u.current = !0));
            },
            [t, g, i.id],
        );
    l.useEffect(() => {
        m.default.track(q.HAw.OPEN_MODAL, {
            type: q.liQ.PREMIUM_GUILD_USER_MODAL,
            location_stack: g,
            location_section: t.section,
            location_object: t.object,
            guild_id: i.id,
        });
    }, [i.id, t, g]);
    let R = (0, n.bG)([A.A], () => A.A.hasFetchedPowerupCatalog(i.id));
    return (
        l.useEffect(() => {
            if (r && R) {
                let e = setTimeout(() => {
                    _();
                }, 100);
                return () => clearTimeout(e);
            }
        }, [r, _, R]),
        (0, s.jsxs)(s.Fragment, {
            children: [
                null != a &&
                    (0, s.jsx)("div", {
                        ref: N,
                        className: ea.Yk,
                        children: (0, s.jsx)(x.xp, {
                            containerRef: N,
                            children: (0, s.jsx)(h.D, {
                                className: ea.b,
                                onClick: E,
                                "aria-label": K.intl.string(K.t.cpT0Cq),
                                children: (0, s.jsx)(f.XSmallIcon, { size: "md", color: "currentColor" }),
                            }),
                        }),
                    }),
                (0, s.jsxs)(j.Gt, {
                    ref: I,
                    className: ea.XG,
                    children: [
                        (0, s.jsxs)("div", {
                            className: ea.wx,
                            children: [
                                (0, s.jsx)(er, { className: ea.y2 }),
                                (0, s.jsxs)("div", {
                                    className: ea.AZ,
                                    children: [
                                        (0, s.jsx)(ee, {
                                            guild: i,
                                            closeLayer: E,
                                            onCtaVisibilityChange: d,
                                            className: ea.Oh,
                                        }),
                                        (0, s.jsx)(V, {}),
                                        (0, s.jsx)(eJ, {
                                            guild: i,
                                            analyticsLocation: t,
                                            videoPlacement: "top",
                                            sourceAnalyticsLocations: g,
                                        }),
                                        (0, s.jsx)(ef, { guild: i }),
                                    ],
                                }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: ea.uE,
                            children: (0, s.jsx)(eG, { ref: p, guild: e.guild, onClose: E }),
                        }),
                        (0, s.jsx)("div", {
                            className: ea.o6,
                            children: (0, s.jsxs)("div", {
                                className: ea.y$,
                                children: [
                                    (0, s.jsx)(eD.A, { className: ea.Q, guild: i }),
                                    (0, s.jsx)(U.A, {}),
                                    (0, s.jsx)(et.A, {}),
                                ],
                            }),
                        }),
                        (0, s.jsx)(T.L, {
                            innerRef: b,
                            onChange: v,
                            children: (0, s.jsx)("div", { ref: b, className: ea.mR }),
                        }),
                    ],
                }),
                (0, s.jsx)(ez, { guild: i, isVisible: !o, closeLayer: E }),
            ],
        })
    );
}
function eY(e) {
    let { guildId: t, close: i, location: o, registerDismissModalHandler: g, scrollToPowerupCards: T } = e,
        x = (0, n.bG)([u.default], () => u.default.getCurrentUser()),
        h = (0, n.bG)([d.A], () => d.A.getGuild(t), [t]),
        f = (0, a.A)(() => Date.now()),
        { analyticsLocations: j } = (0, c.Ay)(r.A.BOOSTED_GUILD_PERKS_MODAL),
        A = h?.id,
        b = l.useCallback(() => {
            (i(),
                null != A &&
                    m.default.track(q.HAw.MODAL_DISMISSED, {
                        type: q.liQ.PREMIUM_GUILD_USER_MODAL,
                        location_stack: j,
                        location_section: o.section,
                        location_object: o.object,
                        guild_id: A,
                        duration_open_ms: Date.now() - f,
                    }));
        }, [j, f, o.object, o.section, i, A]);
    return (l.useLayoutEffect(() => {
        g?.(b);
    }, [b, g]),
    null == x || null == h)
        ? null
        : (0, s.jsx)(c.f5, {
              value: j,
              children: (0, s.jsx)(eZ, { analyticsLocation: o, onClose: b, guild: h, scrollToPowerupCards: T }),
          });
}
function eK(e) {
    let { guildId: t, location: i, scrollToPowerupCards: l } = e,
        n = { current: null };
    (0, o.B8)(
        (e) => {
            let { closeLayer: a } = e;
            return (
                null == n.current && (n.current = a),
                (0, s.jsx)(eY, {
                    close: a,
                    guildId: t,
                    location: i,
                    registerDismissModalHandler: (e) => {
                        n.current = e;
                    },
                    scrollToPowerupCards: l,
                })
            );
        },
        {
            layerKey: "BoostedGuildPerksModalConnected",
            onEscape: () =>
                g._.hasSubscribers(q.jej.MODAL_CLOSE)
                    ? (g._.dispatch(q.jej.MODAL_CLOSE), !0)
                    : null != n.current && (n.current(), !0),
        },
    );
}
