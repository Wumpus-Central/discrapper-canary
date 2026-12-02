n.d(t, { A: () => q });
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(172218),
    o = n(696292),
    u = n(651162),
    c = n(855986),
    d = n(805251),
    m = n(534514),
    g = n(331322),
    h = n(834730),
    E = n(821609),
    f = n(793574),
    p = n(688810),
    x = n(321538),
    C = n(604913),
    v = n(773669),
    A = n(318346),
    L = n(287809),
    b = n(129230),
    y = n(857512),
    _ = n(993408);
let S = (0, n(945810).mj)({
    name: "2026-09-orbs-hero-carousel",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var I = n(304210),
    N = n(39196),
    j = n(258369),
    k = n(808598),
    O = n(93955),
    T = n(212407),
    R = n(521e3),
    D = n(532603),
    P = n(815280),
    M = n(60140),
    B = n(700444),
    w = n(467499);
function H(e) {
    let { block: t, ...n } = e;
    return t.type === u.g.SOCIAL_LAYER_STOREFRONT_PROMOTIONAL_BANNER
        ? (0, l.jsx)(U, { ...n, banner: t })
        : n.renderHero(void 0, n.isLoading);
}
function U(e) {
    let { banner: t, isLoading: n, tab: s, renderHero: a } = e,
        [i, o] = r.useState(!n);
    n || i || o(!0);
    let u = !0 === n && !i,
        { skuIds: c, isLoading: d } = (0, w.l)(t.skuIds, t.applicationId),
        m = u || (d && 0 === c.length);
    return d || 0 !== c.length
        ? a((0, l.jsx)(B.A, { ...t, resolvedSkuIds: c, isLoading: m, tab: s }), m)
        : a(void 0, u);
}
var G = n(602051),
    F = n(758836),
    $ = n(652215),
    V = n(792996),
    K = n(105499);
let W = {
    rankedSkuIds: [],
    name: "",
    unpublishedAt: void 0,
    categorySkuId: void 0,
    summary: void 0,
    type: u.g.HERO,
    categoryStoreListingId: "",
};
function Y(e) {
    let { heroBlockRecord: t, isBlockLoading: n } = e,
        r = S.useConfig({ location: "orbs_hero_block_cards" }).enabled;
    return (0, l.jsx)(M.A, { heroBlockRecord: t, tab: F.G2.ORBS, isBlockLoading: n, layout: r ? "hscroll" : "feed" });
}
let z = (e) => {
        let {
                isLoading: t,
                handleTransition: n,
                category: s,
                heroBlock: S,
                tab: R,
                onVisibilityChange: B,
                badge: w,
                hideButton: H = !1,
                hideCards: U = !1,
                foreground: z,
            } = e,
            q = (0, i.K)(
                (e) => {
                    B?.(e);
                },
                0.1,
                null != B,
            ),
            X = r.useRef(null),
            Q = (0, D.yB)("HeroBlock"),
            Z = (0, c.bG)([L.default], () => L.default.getCurrentUser()),
            J = (0, c.bG)([v.default], () => v.default.locale),
            ee = (0, y.uM)(),
            { analyticsLocations: et } = (0, p.Ay)(f.A.COLLECTIBLES_SHOP_HERO),
            en = (0, I.ST)(),
            el = r.useMemo(
                () =>
                    null != S
                        ? S
                        : null == s
                          ? W
                          : {
                                rankedSkuIds: s.heroRanking ?? [],
                                name: s.name,
                                unpublishedAt: s.unpublishedAt,
                                categorySkuId: s.skuId,
                                summary: s.summary,
                                type: u.g.HERO,
                                categoryStoreListingId: s.storeListingId,
                                bannerDisplayConfig: s.heroBannerDisplayConfig,
                                logoDisplayConfig: s.heroLogoDisplayConfig,
                                heroLogoUrl: s.heroLogoUrl,
                                heroBannerUrl: s.heroBannerUrl,
                                heroBannerAnimatedUrl: s.heroBannerAnimatedUrl,
                            },
                [S, s],
            ),
            er = r.useMemo(() => (0, N.HF)(en, el), [en, el]),
            es = er?.subtype === C.h5.TAKEOVER,
            ea = er?.subtype === C.h5.BASIC,
            ei = es && en?.endsAt != null && null == (0, k.X)(en.endsAt) && R === F.G2.HOME,
            eo = es && !ei,
            eu = (eo || ea) && R === F.G2.COLLECTION_INDEX,
            ec = r.useMemo(
                () => (null != el.foregroundBlock || null == en || ei ? el : (0, N.O8)(en, el, R, J)),
                [en, el, ei, R, J],
            ),
            {
                bannerDisplayConfig: ed,
                logoDisplayConfig: em,
                heroLogo: eg,
                heroBannerStatic: eh,
                heroBannerAnimated: eE,
                heroBannerRive: ef,
            } = (0, T.Kk)(ec),
            ep = ed?.responsive ?? !1,
            ex = ed?.backgroundStyle,
            eC = R === F.G2.ORBS,
            ev = null != s && s.isOrbsExclusive,
            eA = R === F.G2.COLLECTION_INDEX ? G.S.COLLECTION_INDEX : G.S.HOME,
            eL = eC ? V.intl.string(V.t["1CdL8d"]) : V.intl.string(V.t.xYKa1T);
        function eb() {
            eC
                ? ((0, A.Y)({
                      pageType: $.liQ.SHOP_ORBS_TAB,
                      sectionType: $.JJy.ORBS_SHOP_HERO_BLOCK,
                      ctaObject: $.ZSU.CTA_TO_QUEST_HOME,
                  }),
                  (0, x.mA)({ fromContent: o.u.ORBS_SHOP_HERO_CTA }))
                : (n?.({
                      sourceButton: "shop latest category hero",
                      categorySkuId: ec.categorySkuId,
                      isInternalShopDeeplink: !0,
                      isOrbsExclusive: ev,
                  }),
                  b.default.track($.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                      collectibles_shop_session_id: ee?.sessionId,
                      sku_id: ec.categorySkuId,
                      page_type: R,
                      page_section: ee?.pageSection,
                      page_category: ee?.pageCategory,
                      cta_name: "shop latest category hero button",
                  }));
        }
        if (null == Z || (!t && ec === W)) return null;
        function ey() {
            return t || H ? null : (0, l.jsx)(E.$, { variant: "overlay-primary", onClick: eb, text: eL });
        }
        return (0, l.jsx)(p.f5, {
            value: et,
            children: (0, l.jsxs)("div", {
                ref: q,
                className: a()(K.os, {
                    [K.hz]: null != z || (null != ec.foregroundBlock && 0 === ec.rankedSkuIds.length),
                    [K.MW]: null == z && null != ec.foregroundBlock && 0 === ec.rankedSkuIds.length,
                }),
                children: [
                    null,
                    (0, l.jsx)("div", {
                        className: a()(K.vK, { [K.cN]: !1, [K.no]: ep }),
                        style: null != ex ? { background: ex } : void 0,
                        children:
                            null != eh &&
                            (0, l.jsx)(P.A, {
                                bannerStatic: eh,
                                bannerAnimated: eE,
                                bannerRive: void 0,
                                isResponsive: ep,
                                eventTargetRef: X,
                            }),
                    }),
                    (0, l.jsx)("div", {
                        className: a()(K.xX, { [K.ub]: eu, [K._H]: null != z }),
                        children:
                            z ??
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: a()(K.uZ, { [K.no]: ep, [K.RD]: eu }),
                                        children: [
                                            t
                                                ? (0, l.jsx)("div", { className: K.Hw })
                                                : (0, l.jsxs)("div", {
                                                      className: K.Hw,
                                                      children: [
                                                          (0, _.HF)(ec.unpublishedAt) &&
                                                              (0, l.jsx)("div", {
                                                                  className: K.v0,
                                                                  children: (0, l.jsx)(d.E, {
                                                                      type: { text: V.intl.string(V.t["h/uBCR"]) },
                                                                      variant: "inverted",
                                                                  }),
                                                              }),
                                                          (0, l.jsxs)("div", {
                                                              className: K.Wq,
                                                              children: [
                                                                  null != w &&
                                                                      (0, l.jsx)("div", {
                                                                          className: K._I,
                                                                          children: w,
                                                                      }),
                                                                  null != eg &&
                                                                      (0, l.jsx)("img", {
                                                                          className: K.rm,
                                                                          draggable: !1,
                                                                          src: eg,
                                                                          alt: ec.name,
                                                                          style: em?.toDesktopStyles(),
                                                                      }),
                                                                  null != ec.title &&
                                                                      (0, l.jsx)(m.D, {
                                                                          variant: "heading-xxl/semibold",
                                                                          className: eC ? K.DD : void 0,
                                                                          color: "text-strong",
                                                                          children: ec.title,
                                                                      }),
                                                                  null != ec.summary &&
                                                                      "" !== ec.summary &&
                                                                      (0, l.jsx)(g.B, {
                                                                          onClick:
                                                                              null != en && eo
                                                                                  ? (e) => (0, j.h)(e, en, eA)
                                                                                  : void 0,
                                                                          children: (0, l.jsx)(h.E, {
                                                                              variant: eo
                                                                                  ? "body-sm/normal"
                                                                                  : "body-md/normal",
                                                                              className: a()(eC ? K.h4 : K.Tm, {
                                                                                  [K.vd]: eo || ea,
                                                                              }),
                                                                              style: {
                                                                                  color: ec.bannerTextColor ?? void 0,
                                                                              },
                                                                              children: ec.summary,
                                                                          }),
                                                                      }),
                                                              ],
                                                          }),
                                                          null != en &&
                                                              eu &&
                                                              (0, l.jsx)("div", {
                                                                  className: K.Zz,
                                                                  children: (0, l.jsx)(O.A, {
                                                                      collectionId: ec.categorySkuId,
                                                                      variant: "full",
                                                                      surface: eA,
                                                                  }),
                                                              }),
                                                      ],
                                                  }),
                                            !H && !t && (0, l.jsx)("div", { className: K.pv, children: ey() }),
                                        ],
                                    }),
                                    !U &&
                                        (R === F.G2.ORBS
                                            ? (0, l.jsx)(Y, { heroBlockRecord: ec, isBlockLoading: t })
                                            : (0, l.jsx)(M.A, {
                                                  heroBlockRecord: ec,
                                                  tab: R,
                                                  isBlockLoading: t,
                                                  layout: R === F.G2.HOME ? "hscroll" : "feed",
                                                  onViewAll: eb,
                                              })),
                                ],
                            }),
                    }),
                    !t &&
                        ea &&
                        R === F.G2.HOME &&
                        (0, l.jsx)("div", {
                            className: a()(K.xX, K.uC),
                            children: (0, l.jsx)(O.A, { collectionId: ec.categorySkuId, variant: "full", surface: eA }),
                        }),
                ],
            }),
        });
    },
    q = function (e) {
        let t = e.heroBlock?.foregroundBlock;
        return null == t
            ? (0, l.jsx)(z, { ...e })
            : (0, l.jsx)(H, {
                  block: t,
                  isLoading: e.isLoading,
                  tab: e.tab,
                  renderHero: (t, n) => (0, l.jsx)(z, { ...e, foreground: t, isLoading: n }),
              });
    };
