n.d(t, { A: () => eh });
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
    f = n(43990),
    E = n(793574),
    p = n(688810);
(n(323874), n(14289), n(35956));
function x(e) {
    if (null != e)
        try {
            return new URL(e, "https://cdn.discordapp.com").pathname.replace(/\.[^/.]+$/, "");
        } catch {
            return;
        }
}
var v = n(70283),
    A = n(682618),
    C = n(982240),
    y = n(287809),
    b = n(856383),
    L = n(442928),
    _ = n(21974),
    I = n(224689),
    S = n(422533),
    k = n(602674),
    N = n(24898),
    j = n(531685),
    O = n(901573),
    T = n(980376),
    R = n(537023),
    D = n(198399),
    w = n(652215),
    M = n(125090);
function P() {
    return { clicks: 0, opening: !1, heard: !1, configRead: !1, enabled: !1, preview: null };
}
function B(e) {
    let { responsive: t } = e,
        n = (0, c.bG)([y.default], () => y.default.getCurrentUser()?.id),
        s = (0, c.bG)(
            [C.Ay, S.A],
            () =>
                null != n &&
                C.Ay.hasCatalogFor(n) &&
                C.Ay.getBadgeById(v.$.ORB_VOID, n)?.owned != null &&
                !S.A.isModalOpen,
            [n],
        ),
        a = r.useRef(null),
        i = r.useRef(null),
        o = r.useRef(P());
    return (r.useEffect(() => {
        null == n || C.Ay.hasCatalogFor(n) || (0, A.RS)(n, { isAutomatic: !0 });
    }, [n]),
    r.useEffect(() => {
        let e = P();
        return ((o.current = e), () => e.preview?.stop());
    }, [s, n]),
    r.useLayoutEffect(() => {
        let e = a.current,
            n = i.current;
        if (null == e || null == n) return;
        let l = window.matchMedia("(max-width: 1160px)"),
            r = () => {
                let { width: r, height: s } = e.getBoundingClientRect(),
                    a = (function (e, t, n) {
                        if (e <= 0 || t <= 0) return null;
                        let l = Math["contain" === n ? "min" : "max"](e / 3384, t / 1020),
                            r = (e - 3384 * l) / 2 + 2800 * l,
                            s = 74 * l,
                            a = 272 * l,
                            i = 310 * l;
                        return r + a <= 0 || r >= e || s + i <= 0 || s >= t
                            ? null
                            : { left: r, top: s, width: a, height: i };
                    })(r, s, t && !l.matches ? "contain" : "cover");
                if (((n.hidden = null == a), null != a))
                    for (let [e, t] of Object.entries(a)) n.style.setProperty(`--custom-orb-hotspot-${e}`, `${t}px`);
            };
        r();
        let s = new ResizeObserver(r);
        return (
            s.observe(e),
            l.addEventListener("change", r),
            () => {
                (s.disconnect(), l.removeEventListener("change", r));
            }
        );
    }, [s, t]),
    s)
        ? (0, l.jsx)("div", {
              ref: a,
              className: M.q,
              "aria-hidden": !0,
              children: (0, l.jsx)("button", {
                  ref: i,
                  type: "button",
                  className: M.k,
                  "aria-hidden": !0,
                  tabIndex: -1,
                  onMouseDown: (e) => e.preventDefault(),
                  onClick: async function (e) {
                      let t = o.current;
                      if (
                          0 === e.button &&
                          !t.opening &&
                          !S.A.isModalOpen &&
                          i.current?.hidden === !1 &&
                          s &&
                          null != n &&
                          y.default.getCurrentUser()?.id === n &&
                          C.Ay.hasCatalogFor(n) &&
                          C.Ay.getBadgeById(v.$.ORB_VOID, n)?.owned != null
                      ) {
                          if (
                              (t.configRead ||
                                  ((t.enabled = I.T.getConfig(
                                      { location: "orb_shop_void_hotspot" },
                                      { autoTrackExposure: !0 },
                                  ).enabled),
                                  (t.configRead = !0)),
                              t.enabled)
                          ) {
                              if (((t.clicks += 1), t.clicks < 5)) {
                                  (null != t.preview && t.preview.extend()) ||
                                      (t.preview = (function (e) {
                                          if ((0, R.IU)() || 0 >= (0, R.u)() || 0 >= N.Ay.getOutputVolume())
                                              return null;
                                          let t = (0, k.v)();
                                          if (null == t || S.A.isModalOpen) return null;
                                          let n = (0, T.u4)(),
                                              l = t.createGain(),
                                              r = t.createGain();
                                          ((l.gain.value = 0), l.connect(r), r.connect(t.destination));
                                          let s = !1,
                                              a = null,
                                              i = 0,
                                              o = 0,
                                              u = 0,
                                              c = 0,
                                              d = 0,
                                              m = [S.A, N.Ay, j.A, ...R.W4];
                                          function g() {
                                              if (!s) {
                                                  for (let e of ((s = !0), m)) e.removeChangeListener(f);
                                                  (document.removeEventListener("visibilitychange", f),
                                                      t.removeEventListener("statechange", f),
                                                      a?.stop(),
                                                      a?.disconnect(),
                                                      l.disconnect(),
                                                      r.disconnect(),
                                                      n());
                                              }
                                          }
                                          function h() {
                                              return (0, R.IU)() ||
                                                  !j.A.isVisible() ||
                                                  !j.A.isFocused() ||
                                                  document.hidden
                                                  ? 0
                                                  : 0.24 * 0.7 * (0, R.u)() * (N.Ay.getOutputVolume() / 100);
                                          }
                                          function f() {
                                              S.A.isModalOpen
                                                  ? g()
                                                  : !s &&
                                                    (r.gain.setTargetAtTime(h(), t.currentTime, 0.03),
                                                    j.A.isVisible() &&
                                                        j.A.isFocused() &&
                                                        !document.hidden &&
                                                        (0, T.ky)(t));
                                          }
                                          function E() {
                                              if (s) return !1;
                                              if (((0, T.ky)(t), null == a)) return !0;
                                              let e = t.currentTime;
                                              if (e >= o) return (g(), !1);
                                              let n =
                                                  e < d
                                                      ? u + ((1 - u) * (e - c)) / (d - c)
                                                      : Math.min(1, Math.max(0, (o - e) / 3));
                                              return (
                                                  (o = e + 15),
                                                  (u = n),
                                                  (c = e),
                                                  (d = Math.max(i + 3, e + 0.15)),
                                                  l.gain.cancelScheduledValues(e),
                                                  l.gain.setValueAtTime(n, e),
                                                  l.gain.linearRampToValueAtTime(1, d),
                                                  l.gain.setValueAtTime(1, o - 3),
                                                  l.gain.linearRampToValueAtTime(0, o),
                                                  a.stop(o),
                                                  !0
                                              );
                                          }
                                          for (let e of m) e.addChangeListener(f);
                                          return (
                                              document.addEventListener("visibilitychange", f),
                                              t.addEventListener("statechange", f),
                                              !(async function () {
                                                  try {
                                                      let [n] = await Promise.all([(0, T.H7)(t, O._), (0, T.ky)(t)]);
                                                      if (s) return;
                                                      if (!(0, T.zt)(t) || 0 >= h() || S.A.isModalOpen) return void g();
                                                      ((o = (i = t.currentTime) + 15),
                                                          (c = i),
                                                          (d = i + 3),
                                                          ((a = (0, O.T)(t, n, l)).onended = g),
                                                          f(),
                                                          E(),
                                                          e());
                                                  } catch {
                                                      g();
                                                  }
                                              })(),
                                              { extend: E, stop: g }
                                          );
                                      })(() => {
                                          t.heard || ((t.heard = !0), (0, _.uj)());
                                      }));
                                  return;
                              }
                              ((t.opening = !0), (t.clicks = 0), t.preview?.stop(), (t.preview = null));
                              try {
                                  await (0, D.i)({
                                      entrypoint: "orb_shop",
                                      analyticsLocation: {
                                          pageType: w.liQ.SHOP_ORBS_TAB,
                                          sectionType: E.A.ORB_VOID,
                                          ctaObject: E.A.ORB_VOID_SHOP,
                                      },
                                  });
                              } catch (e) {
                                  ((0, L.sY)(), b.A.captureException(e));
                              } finally {
                                  ((t.opening = !1), (t.heard = !1), (t.configRead = !1));
                              }
                          }
                      }
                  },
              }),
          })
        : null;
}
var H = n(321538),
    U = n(604913),
    G = n(773669),
    F = n(318346),
    $ = n(129230),
    V = n(857512),
    K = n(993408);
let W = (0, n(945810).mj)({
    name: "2026-09-orbs-hero-carousel",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var z = n(304210),
    Y = n(39196),
    q = n(258369),
    X = n(808598),
    Q = n(93955),
    Z = n(212407),
    J = n(521e3),
    ee = n(532603),
    et = n(815280),
    en = n(60140),
    el = n(700444),
    er = n(467499);
function es(e) {
    let { block: t, ...n } = e;
    return t.type === u.g.SOCIAL_LAYER_STOREFRONT_PROMOTIONAL_BANNER
        ? (0, l.jsx)(ea, { ...n, banner: t })
        : n.renderHero(void 0, n.isLoading);
}
function ea(e) {
    let { banner: t, isLoading: n, tab: s, renderHero: a } = e,
        [i, o] = r.useState(!n);
    n || i || o(!0);
    let u = !0 === n && !i,
        { skuIds: c, isLoading: d } = (0, er.l)(t.skuIds, t.applicationId),
        m = u || (d && 0 === c.length);
    return d || 0 !== c.length
        ? a((0, l.jsx)(el.A, { ...t, resolvedSkuIds: c, isLoading: m, tab: s }), m)
        : a(void 0, u);
}
var ei = n(602051),
    eo = n(758836),
    eu = n(146587),
    ec = n(105499);
let ed = {
    rankedSkuIds: [],
    name: "",
    unpublishedAt: void 0,
    categorySkuId: void 0,
    summary: void 0,
    type: u.g.HERO,
    categoryStoreListingId: "",
};
function em(e) {
    let { heroBlockRecord: t, isBlockLoading: n } = e,
        r = W.useConfig({ location: "orbs_hero_block_cards" }).enabled;
    return (0, l.jsx)(en.A, { heroBlockRecord: t, tab: eo.G2.ORBS, isBlockLoading: n, layout: r ? "hscroll" : "feed" });
}
let eg = (e) => {
        let t,
            {
                isLoading: n,
                handleTransition: s,
                category: v,
                heroBlock: A,
                tab: C,
                onVisibilityChange: b,
                badge: L,
                hideButton: _ = !1,
                hideCards: I = !1,
                foreground: S,
            } = e,
            k = (0, i.K)(
                (e) => {
                    b?.(e);
                },
                0.1,
                null != b,
            ),
            N = r.useRef(null),
            j = (0, ee.yB)("HeroBlock"),
            O = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
            T = (0, c.bG)([G.default], () => G.default.locale),
            R = (0, V.uM)(),
            { analyticsLocations: D } = (0, p.Ay)(E.A.COLLECTIBLES_SHOP_HERO),
            M = (0, z.ST)(),
            P = r.useMemo(
                () =>
                    null != A
                        ? A
                        : null == v
                          ? ed
                          : {
                                rankedSkuIds: v.heroRanking ?? [],
                                name: v.name,
                                unpublishedAt: v.unpublishedAt,
                                categorySkuId: v.skuId,
                                summary: v.summary,
                                type: u.g.HERO,
                                categoryStoreListingId: v.storeListingId,
                                bannerDisplayConfig: v.heroBannerDisplayConfig,
                                logoDisplayConfig: v.heroLogoDisplayConfig,
                                heroLogoUrl: v.heroLogoUrl,
                                heroBannerUrl: v.heroBannerUrl,
                                heroBannerAnimatedUrl: v.heroBannerAnimatedUrl,
                            },
                [A, v],
            ),
            W = r.useMemo(() => (0, Y.HF)(M, P), [M, P]),
            J = W?.subtype === U.h5.TAKEOVER,
            el = W?.subtype === U.h5.BASIC,
            er = J && M?.endsAt != null && null == (0, X.X)(M.endsAt) && C === eo.G2.HOME,
            es = J && !er,
            ea = (es || el) && C === eo.G2.COLLECTION_INDEX,
            eg = r.useMemo(
                () => (null != P.foregroundBlock || null == M || er ? P : (0, Y.O8)(M, P, C, T)),
                [M, P, er, C, T],
            ),
            {
                bannerDisplayConfig: eh,
                logoDisplayConfig: ef,
                heroLogo: eE,
                heroBannerStatic: ep,
                heroBannerAnimated: ex,
                heroBannerRive: ev,
            } = (0, Z.Kk)(eg),
            eA = eh?.responsive ?? !1,
            eC = eh?.backgroundStyle,
            ey = C === eo.G2.ORBS,
            eb =
                ey &&
                !n &&
                null == S &&
                !es &&
                null != (t = x(ep)) &&
                t ===
                    x(
                        "https://cdn.discordapp.com/assets/content/8f774ab3b8482a9fd205e8b7285cc372448c4893d8fe9b50d37ddb70c922240d.png",
                    ) &&
                (null == ex ||
                    x(ex) ===
                        x(
                            "https://cdn.discordapp.com/assets/content/036a2a2052128642bed9dd7babcfec3d7e5a42d3d294ef000b40350ecca12bc0.webm",
                        )),
            eL = null != v && v.isOrbsExclusive,
            e_ = C === eo.G2.COLLECTION_INDEX ? ei.S.COLLECTION_INDEX : ei.S.HOME,
            eI = ey ? eu.intl.string(eu.t["1CdL8d"]) : eu.intl.string(eu.t.xYKa1T);
        function eS() {
            ey
                ? ((0, F.Y)({
                      pageType: w.liQ.SHOP_ORBS_TAB,
                      sectionType: w.JJy.ORBS_SHOP_HERO_BLOCK,
                      ctaObject: w.ZSU.CTA_TO_QUEST_HOME,
                  }),
                  (0, H.mA)({ fromContent: o.u.ORBS_SHOP_HERO_CTA }))
                : (s?.({
                      sourceButton: "shop latest category hero",
                      categorySkuId: eg.categorySkuId,
                      isInternalShopDeeplink: !0,
                      isOrbsExclusive: eL,
                  }),
                  $.default.track(w.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                      collectibles_shop_session_id: R?.sessionId,
                      sku_id: eg.categorySkuId,
                      page_type: C,
                      page_section: R?.pageSection,
                      page_category: R?.pageCategory,
                      cta_name: "shop latest category hero button",
                  }));
        }
        if (null == O || (!n && eg === ed)) return null;
        function ek() {
            return n || _ ? null : (0, l.jsx)(f.$, { variant: "overlay-primary", onClick: eS, text: eI });
        }
        let eN =
                null != ep &&
                (0, l.jsx)(et.A, {
                    bannerStatic: ep,
                    bannerAnimated: ex,
                    bannerRive: void 0,
                    isResponsive: eA,
                    eventTargetRef: N,
                }),
            ej = null != eC ? { background: eC } : void 0;
        return (0, l.jsx)(p.f5, {
            value: D,
            children: (0, l.jsxs)("div", {
                ref: k,
                className: a()(ec.os, {
                    [ec.hz]: null != S || (null != eg.foregroundBlock && 0 === eg.rankedSkuIds.length),
                    [ec.MW]: null == S && null != eg.foregroundBlock && 0 === eg.rankedSkuIds.length,
                }),
                children: [
                    null,
                    (0, l.jsx)("div", {
                        className: a()(ec.vK, { [ec.cN]: !1, [ec.no]: eA, [ec.sO]: eb }),
                        style: eb ? void 0 : ej,
                        children: eb
                            ? (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      (0, l.jsx)("div", { className: ec.h6, style: ej, children: eN }),
                                      (0, l.jsx)(B, { responsive: eA }),
                                  ],
                              })
                            : eN,
                    }),
                    (0, l.jsx)("div", {
                        className: a()(ec.xX, { [ec.RJ]: eb, [ec.ub]: ea, [ec._H]: null != S }),
                        children:
                            S ??
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: a()(ec.uZ, { [ec.no]: eA, [ec.RD]: ea }),
                                        children: [
                                            n
                                                ? (0, l.jsx)("div", { className: ec.Hw })
                                                : (0, l.jsxs)("div", {
                                                      className: ec.Hw,
                                                      children: [
                                                          (0, K.HF)(eg.unpublishedAt) &&
                                                              (0, l.jsx)("div", {
                                                                  className: ec.v0,
                                                                  children: (0, l.jsx)(d.E, {
                                                                      type: { text: eu.intl.string(eu.t["h/uBCR"]) },
                                                                      variant: "inverted",
                                                                  }),
                                                              }),
                                                          (0, l.jsxs)("div", {
                                                              className: ec.Wq,
                                                              children: [
                                                                  null != L &&
                                                                      (0, l.jsx)("div", {
                                                                          className: ec._I,
                                                                          children: L,
                                                                      }),
                                                                  null != eE &&
                                                                      (0, l.jsx)("img", {
                                                                          className: ec.rm,
                                                                          draggable: !1,
                                                                          src: eE,
                                                                          alt: eg.name,
                                                                          style: ef?.toDesktopStyles(),
                                                                      }),
                                                                  null != eg.title &&
                                                                      (0, l.jsx)(m.D, {
                                                                          variant: "heading-xxl/semibold",
                                                                          className: ey ? ec.DD : void 0,
                                                                          color: "text-strong",
                                                                          children: eg.title,
                                                                      }),
                                                                  null != eg.summary &&
                                                                      "" !== eg.summary &&
                                                                      (0, l.jsx)(g.B, {
                                                                          onClick:
                                                                              null != M && es
                                                                                  ? (e) => (0, q.h)(e, M, e_)
                                                                                  : void 0,
                                                                          children: (0, l.jsx)(h.E, {
                                                                              variant: es
                                                                                  ? "body-sm/normal"
                                                                                  : "body-md/normal",
                                                                              className: a()(ey ? ec.h4 : ec.Tm, {
                                                                                  [ec.vd]: es || el,
                                                                              }),
                                                                              style: {
                                                                                  color: eg.bannerTextColor ?? void 0,
                                                                              },
                                                                              children: eg.summary,
                                                                          }),
                                                                      }),
                                                              ],
                                                          }),
                                                          null != M &&
                                                              ea &&
                                                              (0, l.jsx)("div", {
                                                                  className: ec.Zz,
                                                                  children: (0, l.jsx)(Q.A, {
                                                                      collectionId: eg.categorySkuId,
                                                                      variant: "full",
                                                                      surface: e_,
                                                                  }),
                                                              }),
                                                      ],
                                                  }),
                                            !_ && !n && (0, l.jsx)("div", { className: ec.pv, children: ek() }),
                                        ],
                                    }),
                                    !I &&
                                        (C === eo.G2.ORBS
                                            ? (0, l.jsx)(em, { heroBlockRecord: eg, isBlockLoading: n })
                                            : (0, l.jsx)(en.A, {
                                                  heroBlockRecord: eg,
                                                  tab: C,
                                                  isBlockLoading: n,
                                                  layout: C === eo.G2.HOME ? "hscroll" : "feed",
                                                  onViewAll: eS,
                                              })),
                                ],
                            }),
                    }),
                    !n &&
                        el &&
                        C === eo.G2.HOME &&
                        (0, l.jsx)("div", {
                            className: a()(ec.xX, ec.uC),
                            children: (0, l.jsx)(Q.A, { collectionId: eg.categorySkuId, variant: "full", surface: e_ }),
                        }),
                ],
            }),
        });
    },
    eh = function (e) {
        let t = e.heroBlock?.foregroundBlock;
        return null == t
            ? (0, l.jsx)(eg, { ...e })
            : (0, l.jsx)(es, {
                  block: t,
                  isLoading: e.isLoading,
                  tab: e.tab,
                  renderHero: (t, n) => (0, l.jsx)(eg, { ...e, foreground: t, isLoading: n }),
              });
    };
