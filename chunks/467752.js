(t.r(l), t.d(l, { SocialLayerStorefrontInnerWrapper: () => eN, default: () => ev }));
var a = t(477900),
    n = t(582128),
    s = t(503698),
    i = t.n(s),
    r = t(115560),
    o = t(855986),
    d = t(638495),
    u = t(289873),
    c = t(534514),
    p = t(834730),
    g = t(444927),
    f = t(220839),
    I = t(793574),
    m = t(688810),
    h = t(976860),
    x = t(435658),
    _ = t(634110),
    S = t(46653),
    A = t(696451),
    b = t(71393),
    k = t(67480),
    j = t(927813),
    v = t(449054),
    E = t(871123),
    N = t(733391),
    y = t(439303),
    L = t(353281),
    M = t(832163),
    C = t(517352),
    R = t(554146),
    T = t(308588),
    G = t(826673),
    O = t(543862),
    P = t(641436),
    H = t(49999),
    D = t(171616),
    F = t(317560),
    w = t(62617);
function $(e) {
    let { alt: l, ariaLabel: t, ariaHidden: s, role: i, width: r, height: o, className: d, style: u } = e,
        c = n.useMemo(
            () => (0, w.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [r, o, u],
        );
    return (0, a.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/0ebc111b10e8d33bd2e363de426d3214a0efde115bc844528d489277e592c316.svg",
        className: (0, w.Z)(d),
        alt: l,
        "aria-label": t,
        "aria-hidden": s,
        role: i ?? "img",
    });
}
var W = t(28863),
    Y = t(188275),
    U = t(396400),
    B = t(146587),
    V = t(771442);
function K() {
    return (0, a.jsxs)("div", {
        className: V.p,
        children: [
            (0, a.jsx)("div", {
                className: V.b,
                children: (0, a.jsx)($, { alt: "", ariaHidden: !0, role: "presentation" }),
            }),
            (0, a.jsx)(c.D, {
                variant: "heading-lg/semibold",
                color: "text-strong",
                children: B.intl.string(U.default["0XMNl5"]),
            }),
            (0, a.jsxs)(p.E, {
                variant: "body-md/normal",
                color: "text-subtle",
                children: [B.intl.string(U.default.NZbasC), (0, a.jsx)("br", {}), B.intl.string(U.default.Tc8sxG)],
            }),
            (0, a.jsx)(p.E, {
                variant: "body-md/medium",
                children: (0, a.jsx)(W.Anchor, { href: Y.uy, children: B.intl.string(U.default.KPCFC9) }),
            }),
        ],
    });
}
var Z = t(964395),
    q = t(516521),
    J = t(765671),
    Q = t(977445),
    X = t(356118),
    z = t(937427),
    ee = t(773669),
    el = t(129230),
    et = t(945810);
let ea = (0, et.mj)({
        name: "2026-12-game-shop-layout-system",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    en = (0, et.mj)({
        name: "2026-10-slayer-storefront-single-sku-wide-header",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var es = t(898523),
    ei = t(897723),
    er = t(371794),
    eo = t(199023);
function ed(e) {
    let { applicationId: l, backgroundImageAssetId: t, isHero: n = !1 } = e,
        s = null != t ? (0, er.YE)(l, t, 2048, E.pV) : null;
    return (0, a.jsx)("div", {
        className: i()(eo._Q, { [eo.gv]: n }),
        children:
            null != s
                ? (0, a.jsx)("div", { className: i()(eo.iL, { [eo.C$]: n }), style: { backgroundImage: `url(${s})` } })
                : null,
    });
}
var eu = t(962299),
    ec = t(504082);
function ep(e) {
    let { className: l, skuIds: t, variant: n = ei.s6.SMALL, analyticsLocations: s } = e;
    return null == t || 0 === t.length
        ? null
        : (0, a.jsx)("div", {
              className: i()(l, ec.kL, ec.$2, { [ec.Wc]: n === ei.s6.MEDIUM, [ec.ST]: n === ei.s6.FULL_WIDTH }),
              children: t.map((e, l) =>
                  (0, a.jsx)(ei.Ay, { positionInSection: l, skuId: e, variant: n, analyticsLocations: s }, `${e}-${l}`),
              ),
          });
}
var eg = t(534125);
function ef(e) {
    let { analyticsSectionId: l, sectionTitle: t, skuIds: s, variant: r = ei.s6.SMALL, hasTopMargin: o = !0 } = e,
        d = n.useMemo(() => ({ pageSection: l, pageSectionTitle: t }), [l, t]);
    if (null == s || 0 === s.length) return null;
    let u = null != t && t.length > 0;
    return (0, a.jsx)(y.E9, {
        newValue: d,
        children: (0, a.jsxs)("div", {
            className: eg.hd,
            children: [
                u &&
                    (0, a.jsx)(c.D, {
                        variant: "heading-lg/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        className: eg.Gf,
                        children: t,
                    }),
                (0, a.jsx)(ep, { className: i()({ [eg.EM]: u, [eg.Nt]: !o }), skuIds: s, variant: r }),
            ],
        }),
    });
}
var eI = t(59520),
    em = t(652215);
function eh(e, l, t, a) {
    let { scrollTop: n = 0, scrollOffset: s = 0, scrollHeight: i = 0, scrollWidth: r = 0 } = a;
    if (i > 0) {
        let a = (n + s) / i;
        if (a > 0) {
            let {
                sessionId: n,
                guildId: s,
                applicationId: o,
                pageIndex: d,
                pageTitle: u,
                isUserGuildMember: c,
                pageHasLeaderboard: p,
            } = l;
            el.default.track(e, {
                slayer_storefront_session_id: n,
                guild_id: s,
                application_id: o,
                page_index: d,
                page_title: u,
                is_user_guild_member: c,
                page_has_leaderboard: p,
                scroll_visible_percent: a,
                page_height: Math.round(i),
                page_width: Math.round(r),
                location_stack: t,
            });
        }
    }
}
var ex = t(167551);
let e_ = {
    CollectiblesProductCard: function (e) {
        let { skuId: l } = e;
        return (0, a.jsx)(ei.Ay, { skuId: l });
    },
};
function eS(e) {
    let { applicationId: l, pageIndex: t, fallback: s, template: i } = e,
        r = (0, o.bG)([ee.default], () => ee.default.locale),
        d = n.useMemo(() => ({ application_id: l, page_index: t, locale: r }), [l, t, r]),
        [u, c] = n.useState(null),
        p = n.useCallback(() => c(d), [d]);
    return u === d
        ? s
        : (0, a.jsx)(X.Z_, {
              tenantId: i.tenantId,
              templateId: i.templateId,
              requestParams: d,
              overrides: e_,
              onError: p,
              onEmptyLayout: p,
          });
}
function eA(e) {
    let l,
        t,
        { applicationId: s, page: r, scrollerClassName: d, promotionBannerClassName: u } = e,
        c = en.useConfig({ location: "SocialLayerStorefrontPage.singleSkuHeader" }).enabled,
        p = (0, o.bG)([M.A], () => M.A.getGameShopTemplate()),
        g = (0, Q.uS)(s),
        f = (0, o.bG)([z.A], () => z.A.getPromotionIdOverride()),
        I = !g && null == f;
    ea.useConfig({ location: "SocialLayerStorefrontPage.gameShopLayoutSystem" }, { autoTrackExposure: I });
    let h = I ? p : null,
        x = null != h,
        { ref: _, width: S } = (0, J.Ay)(),
        A = !x && c && r?.skuIds.length === 1,
        b = (0, y.jM)(),
        { analyticsLocations: k } = (0, m.Ay)(),
        j = n.useRef(null),
        { handleScroll: v } =
            ((l = n.useRef(b)),
            n.useEffect(() => {
                l.current = b;
            }, [b]),
            (t = (0, eI.I)(eh, 5e3, [], { trailing: !0 })),
            {
                handleScroll: n.useCallback(() => {
                    if (null != j.current) {
                        let e = j.current.getScrollerNode(),
                            a = l.current;
                        null != e &&
                            t(em.HAw.SLAYER_STOREFRONT_PAGE_SCROLLED, a, k, {
                                scrollTop: e.scrollTop,
                                scrollOffset: e.offsetHeight,
                                scrollHeight: e.scrollHeight,
                                scrollWidth: e.scrollWidth,
                            });
                    }
                }, [t, k, j]),
            });
    n.useLayoutEffect(() => {
        j.current?.getScrollerNode()?.scrollTo({ top: 0, behavior: "instant" });
    }, [s, b.pageIndex]);
    let [E, N] = n.useMemo(() => {
        if (r?.skuIds == null || 0 === r.skuIds.length) return [[], []];
        let e = Math.round(S ?? 0);
        return r?.leaderboard == null || null == e || e < 564
            ? [[], r.skuIds]
            : e < 1104
              ? r.skuIds.length >= 2
                  ? [[], r.skuIds]
                  : [r.skuIds.slice(0, 1), r.skuIds.slice(1)]
              : [r.skuIds.slice(0, 2), r.skuIds.slice(2)];
    }, [r, S]);
    if (
        (n.useEffect(() => {
            let {
                sessionId: e,
                guildId: l,
                pageIndex: t,
                pageTitle: a,
                isUserGuildMember: n,
                pageHasLeaderboard: i,
            } = b;
            el.default.track(em.HAw.SLAYER_STOREFRONT_PAGE_VIEWED, {
                slayer_storefront_session_id: e,
                guild_id: l,
                application_id: s,
                active_storefront_promotion_ids: (0, es.I)(s),
                page_index: t,
                page_title: a,
                is_user_guild_member: n,
                page_has_leaderboard: i,
                location_stack: k,
            });
        }, [b, s, k]),
        null == r)
    )
        return null;
    let L = A
            ? (0, a.jsx)(ef, {
                  analyticsSectionId: "featured-top-section",
                  skuIds: r.skuIds,
                  variant: ei.s6.FULL_WIDTH,
                  hasTopMargin: !1,
              })
            : (0, a.jsxs)(a.Fragment, {
                  children: [
                      (0, a.jsx)(ef, { analyticsSectionId: "featured-top-section", skuIds: E, variant: ei.s6.MEDIUM }),
                      (0, a.jsx)(ef, { analyticsSectionId: "non-featured-top-section", skuIds: N }),
                  ],
              }),
        C = (0, a.jsxs)(a.Fragment, {
            children: [
                L,
                r.sections?.map((e, l) =>
                    (0, a.jsx)(
                        ef,
                        { analyticsSectionId: `index:${l}`, sectionTitle: e.title ?? void 0, skuIds: e.skuIds },
                        `${e.title}-${l}`,
                    ),
                ),
            ],
        });
    return (0, a.jsx)(q.Ch, {
        ref: j,
        onScroll: v,
        className: d,
        children: (0, a.jsxs)("div", {
            className: ex.Qs,
            children: [
                (0, a.jsx)(ed, {
                    applicationId: s,
                    backgroundImageAssetId: r.leaderboard?.backgroundImageAssetId,
                    isHero: A && r.leaderboard?.backgroundImageAssetId != null,
                }),
                (0, a.jsx)("div", {
                    className: i()(ex.rb, u),
                    children: (0, a.jsx)(eu.M, { applicationId: s, analyticsLocations: k }),
                }),
                (0, a.jsx)("section", {
                    ref: _,
                    className: ex.kL,
                    children:
                        null != h
                            ? (0, a.jsx)(eS, {
                                  applicationId: s,
                                  pageIndex: b.pageIndex ?? 0,
                                  fallback: C,
                                  template: h,
                              })
                            : C,
                }),
            ],
        }),
    });
}
var eb = t(537067);
let ek = 10 * j.A.Millis.SECOND;
function ej(e) {
    let {
            className: l,
            scrollerClassName: t,
            promotionBannerClassName: s,
            storefront: i,
            guildId: r,
            selectedPageIndex: o,
            selectedSku: u,
            renderHeader: c,
            getSocialLayerStorefrontLink: p,
        } = e,
        g = (0, d.k)(),
        f = (0, y.jM)(),
        m = n.useRef(f);
    n.useEffect(() => {
        m.current = f;
    }, [f]);
    let x = n.useCallback(() => {
            null != p && (0, h.bG)(p(0));
        }, [p]),
        _ = u?.id;
    return (
        n.useEffect(() => {
            if (null != _)
                return (
                    (0, F.R)({
                        customNavigateToSocialLayerStorefront: x,
                        skuId: _,
                        applicationId: i.applicationId,
                        isStorefront: !0,
                        analyticsLocations: [I.A.SOCIAL_LAYER_STOREFRONT],
                        analyticsContext: m.current,
                        contextKey: g,
                        onClose: () => {
                            let { pathname: e, search: l } = (0, h.JK)().location;
                            (0, E.rG)(e, l, i.applicationId, r) && null != p && (0, h.bG)(p(o));
                        },
                    }),
                    () => {
                        (0, F.j)(g);
                    }
                );
        }, [r, o, _, i.applicationId, p, x, g]),
        (0, a.jsxs)("div", {
            className: l,
            children: [
                c?.(o, i),
                (0, a.jsx)(eA, {
                    applicationId: i.applicationId,
                    page: i.pages[o],
                    scrollerClassName: t,
                    promotionBannerClassName: s,
                }),
            ],
        })
    );
}
function ev(e) {
    let { match: l } = e,
        { guildId: t, gameShopPageIndex: s, gameShopSkuId: i } = l.params,
        r = (0, o.bG)([S.default], () => S.default.getSessionId(), []),
        d = n.useCallback((e, l, a) => em.BVt.CHANNELS_GAME_SHOP(t, e ?? 0, l, a), [t]),
        u = (0, E.nY)(t),
        c = n.useCallback((e, l) => (0, a.jsx)(Z.A, { storefront: l, selectedPageIndex: e }), []);
    return (
        n.useEffect(() => {
            null == t || null == r || (null == b.A.getGuild(t) && (0, v.Z2)(t, {}, { shouldNavigate: !1 }));
        }, [t, r]),
        (0, a.jsx)(eN, {
            applicationId: u,
            guildId: t,
            skuId: i,
            pageIndex: null != s ? parseInt(s, 10) : void 0,
            analyticsPlacement: y.Ye.SLAYER_SERVER_SHOP,
            renderHeader: c,
            getSocialLayerStorefrontLink: d,
        })
    );
}
function eE(e) {
    let { className: l } = e,
        [t, s] = n.useState(!1);
    return ((0, f.A)(() => s(!0), ek), t)
        ? (0, a.jsx)("div", { className: l, children: (0, a.jsx)(K, {}) })
        : (0, a.jsx)("div", { className: i()(eb.u1, l), children: (0, a.jsx)(u.y, {}) });
}
function eN(e) {
    var l;
    let t,
        s,
        f,
        {
            applicationId: b,
            guildId: j,
            skuId: v,
            pageIndex: E = 0,
            analyticsLocation: w = I.A.SOCIAL_LAYER_STOREFRONT,
            analyticsPlacement: $,
            className: W = eb.gI,
            scrollerClassName: Y,
            promotionBannerClassName: V,
            renderHeader: K,
            getSocialLayerStorefrontLink: Z,
        } = e,
        q = (0, d.k)(),
        J = i()(eb.kL, W),
        { analyticsLocations: Q } = (0, m.Ay)(w),
        { storefront: X, storefrontState: z, isTestMode: ee } = (0, D.A)({ applicationId: b, guildId: j }),
        el = (0, o.bG)([k.A], () => k.A.get(v), [v]);
    ((0, _.pE)(),
        (0, x.x)({ applicationId: X?.applicationId }),
        (l = X?.applicationId),
        (t = (0, P.uF)(C.oW.NAGBAR)),
        (s = t?.surface),
        (f = t?.promotionId),
        (0, n.useEffect)(() => {
            null == f ||
                null == s ||
                s.ctaAction !== T.dz.OPEN_SOCIAL_LAYER_STOREFRONT ||
                s.navigableStorefrontApplicationId?.value == null ||
                s.navigableStorefrontApplicationId.value !== l ||
                (0, G.u$)(R.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, f).isDismissed ||
                (0, O.qr)(R.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, f, {
                    dismissAction: H.i.INDIRECT_ACTION,
                    forceTrack: !0,
                });
        }, [s, f, l]));
    let et = (0, o.bG)([M.A], () => j ?? M.A.getGuildIdFromApplicationId(b), [j, b]),
        ea = (0, g.A)(() => (0, r.A)()),
        en = (0, o.bG)([A.Ay, S.default], () => A.Ay.isMember(et, S.default.getId()), [et]),
        es = n.useMemo(() => (null == E || isNaN(E) || (null != X && E >= X.pages.length) ? 0 : E), [E, X]),
        ei = X?.pages[es]?.title ?? null,
        er = X?.pages[es]?.leaderboard != null,
        eo = n.useMemo(
            () => ({
                placement: $,
                sessionId: ea,
                guildId: et,
                applicationId: b,
                pageIndex: es,
                pageTitle: ei,
                isUserGuildMember: en,
                pageHasLeaderboard: er,
            }),
            [$, ea, et, b, es, ei, en, er],
        );
    n.useEffect(() => {
        null != b && (0, N.SP)(b, es, null != v ? v : null);
    }, [b, es, v]);
    let ed = n.useMemo(() => {
            if (null != Z) return (e) => (0, h.pX)(Z(e));
        }, [Z]),
        eu = n.useCallback(
            (e, l, t) => {
                null != Z
                    ? (0, h.bG)(Z(es, e, t))
                    : (0, F.R)({
                          skuId: e,
                          applicationId: l,
                          isStorefront: !0,
                          analyticsLocations: Q,
                          analyticsContext: eo,
                          contextKey: q,
                      });
            },
            [Z, es, Q, eo, q],
        );
    return null == b || null == X
        ? null != z && "loading" !== z
            ? (0, a.jsxs)("div", {
                  className: i()(eb.p$, J),
                  children: [
                      (0, a.jsx)(c.D, {
                          variant: "heading-lg/semibold",
                          color: "text-strong",
                          children: B.intl.string(U.default.OvBwPV),
                      }),
                      (0, a.jsx)(p.E, {
                          variant: "body-md/normal",
                          color: "text-subtle",
                          children: B.intl.string(U.default["Sy7D+/"]),
                      }),
                  ],
              })
            : ee
              ? (0, a.jsx)(eE, { className: J }, b)
              : (0, a.jsx)("div", { className: i()(eb.u1, J), children: (0, a.jsx)(u.y, {}) })
        : (0, a.jsx)(m.f5, {
              value: Q,
              children: (0, a.jsx)(L.J, {
                  navigateToStorefrontPage: ed,
                  viewProductDetails: eu,
                  children: (0, a.jsx)(y.E9, {
                      newValue: eo,
                      children: (0, a.jsx)(ej, {
                          className: J,
                          scrollerClassName: Y,
                          promotionBannerClassName: V,
                          storefront: X,
                          guildId: et,
                          selectedPageIndex: es,
                          selectedSku: el,
                          renderHeader: K,
                          getSocialLayerStorefrontLink: Z,
                      }),
                  }),
              }),
          });
}
