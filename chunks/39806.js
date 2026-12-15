n.d(t, { A: () => tj });
var l,
    r,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    o = n.n(i),
    u = n(651162),
    c = n(554146),
    d = n(516521),
    m = n(534514),
    g = n(43990),
    h = n(543862),
    f = n(196736),
    E = n(129230),
    p = n(857512);
let x = a.createContext(null);
function A(e) {
    let { blockType: t, children: n } = e,
        l = a.useMemo(() => ({ blockType: t }), [t]);
    return (0, s.jsx)(x.Provider, { value: l, children: n });
}
var v = n(304210),
    C = n(208930),
    b = n(100057),
    y = n(599062),
    L = n(998694),
    _ = n(415926),
    S = n(156150),
    I = n(607399),
    N = n(946015),
    k = n(717421),
    j = n(834730);
n(321073);
var O = n(140735),
    T = n(496431),
    R = n(146587),
    D = n(302326);
function w(e) {
    let { endDate: t, size: n = "md", className: l, showSeconds: r = !1 } = e,
        { days: a, hours: i, minutes: u, seconds: c } = (0, T.A)(t),
        d = (function (e, t, n, l, r) {
            function s(e) {
                return `${e.toString().padStart(2, "0")}`;
            }
            let a = [s(e), s(t), s(n)];
            return (r && a.push(s(l)), a.join(":"));
        })(a, i, u, c, r);
    return (0, s.jsxs)("div", {
        className: o()(D.kL, l),
        role: "timer",
        children: [
            d
                .split("")
                .map((e, t) =>
                    ":" === e
                        ? (0, s.jsx)(
                              j.E,
                              {
                                  color: "none",
                                  variant: "md" === n ? "heading-lg/semibold" : "heading-xxl/semibold",
                                  className: D.eC,
                                  "aria-hidden": !0,
                                  tag: "div",
                                  children: e,
                              },
                              t,
                          )
                        : (0, s.jsx)(
                              j.E,
                              {
                                  color: "text-overlay-light",
                                  variant: "md" === n ? "heading-sm/semibold" : "heading-xl/semibold",
                                  className: D.ai,
                                  "aria-hidden": !0,
                                  tag: "div",
                                  children: e,
                              },
                              t,
                          ),
                ),
            (0, s.jsx)(O.A, { children: R.intl.format(R.t.j6IyVe, { days: a, hours: i, minutes: u }) }),
        ],
    });
}
var P = n(685879);
let M = a.memo(function (e) {
    let { countdownTimerBlock: t, isVisible: n } = e,
        l = (0, k.z)({
            transform: `translateX(-50%) ${n ? "translateY(-75%)" : "translateY(0%)"}`,
            opacity: +!!n,
            config: { tension: 120, friction: 12 },
        });
    return (0, s.jsxs)(S.animated.div, {
        className: o()([P.lP, I.Fr && P.yJ]),
        role: "status",
        style: {
            ...l,
            ...(null != t.bannerUrl &&
                "" !== t.bannerUrl && {
                    backgroundImage: `url(${t.bannerUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "top",
                }),
        },
        children: [
            (0, s.jsxs)(N.s, {
                direction: N.s.Direction.VERTICAL,
                children: [
                    (0, s.jsx)(j.E, {
                        variant: "body-md/medium",
                        className: P.Wx,
                        style: null != t.textColor && "" !== t.textColor ? { color: t.textColor } : void 0,
                        children: t.title,
                    }),
                    null != t.body &&
                        "" !== t.body &&
                        (0, s.jsx)(j.E, {
                            variant: "body-sm/medium",
                            className: P.w9,
                            style: null != t.textColor && "" !== t.textColor ? { color: t.textColor } : void 0,
                            children: t.body,
                        }),
                ],
            }),
            (0, s.jsx)(w, { endDate: t.endTime }),
        ],
    });
});
var B = n(424918),
    H = n(793574),
    U = n(688810),
    G = n(454688),
    F = n(196231),
    $ = n(105499);
function V(e) {
    let { handleTransition: t, featuredBlockRecord: n } = e;
    return (0, s.jsx)("div", {
        className: o()($.n9, $.YB),
        children: n?.subblocks.map((e, n) =>
            e.type === B.u.CATEGORY
                ? (0, s.jsx)(
                      p.R9,
                      {
                          newValue: {
                              categoryPosition: 1,
                              pageCategory: e.name,
                              pageSection: "featured_block",
                              tilePosition: n,
                          },
                          children: (0, s.jsx)(
                              F.S,
                              { subblock: e, enablePreview: 0 === n, handleTransition: t },
                              e.categoryStoreListingId,
                          ),
                      },
                      e.categoryStoreListingId,
                  )
                : (e.type, null),
        ),
    });
}
function K(e) {
    let { handleTransition: t, categories: n } = e;
    if (null == n || n.length < 2) return null;
    let [l, r] = n;
    return (0, s.jsx)("div", {
        className: o()($.n9, $.YB),
        children: (0, s.jsxs)(p.R9, {
            newValue: {
                categoryPosition: 1,
                pageCategory: null != l ? l.name : r?.name,
                pageSection: "featured_block",
                tilePosition: +(null == l),
            },
            children: [
                null != l && (0, s.jsx)(F.S, { category: l, enablePreview: !0, handleTransition: t }),
                null != r && (0, s.jsx)(F.S, { category: r, handleTransition: t }),
            ],
        }),
    });
}
let W = function (e) {
    let { isLoading: t, handleTransition: n, categories: l, featuredBlockRecord: r } = e,
        { analyticsLocations: a } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_FEATURED_BLOCK);
    return t
        ? (0, s.jsxs)("div", { className: o()($.n9, $.YB), children: [(0, s.jsx)(G.R3, {}), (0, s.jsx)(G.R3, {})] })
        : null != r
          ? (0, s.jsx)(U.f5, {
                value: a,
                children: (0, s.jsx)(V, { featuredBlockRecord: r, handleTransition: n, isLoading: !1 }),
            })
          : (0, s.jsx)(U.f5, {
                value: a,
                children: (0, s.jsx)(K, { categories: l, handleTransition: n, isLoading: !1 }),
            });
};
var z = n(334279),
    Y =
        (((l = {}).RECOMMENDED = "recommended"),
        (l.POPULAR = "popular"),
        (l.RECENT = "recent"),
        (l.PRICE_LOW_TO_HIGH = "price_low_to_high"),
        (l.RANDOM = "random"),
        l),
    q = n(855986),
    X = n(691885),
    Q = n(775602),
    Z = n(287809),
    J = n(531685),
    ee = n(503089),
    et = n(511265),
    en = n(682301),
    el = n(505774),
    er = n(561769),
    es = n(484469),
    ea = n(621466),
    ei =
        (((r = {}).MOUNTED = "mounted"),
        (r.SORT_OUT = "sort-out"),
        (r.SORT_IN = "sort-in"),
        (r.SHUFFLE_OUT = "shuffle-out"),
        (r.SHUFFLE_IN = "shuffle-in"),
        (r.FINISHED = "finished"),
        r),
    eo = n(401864),
    eu = n(124987),
    ec = n(946716);
let ed = {
    [Y.RECENT]: { sortType: eu.$.RECENCY, sortDirection: eo.A.DESC },
    [Y.PRICE_LOW_TO_HIGH]: { sortType: eu.$.PRICE, sortDirection: eo.A.ASC },
};
n(667532);
var em = n(153488),
    eg = n(652215),
    eh = n(532603),
    ef = n(866665),
    eE = n(939249),
    ep = n(885574),
    ex = n(975807),
    eA = n(975571),
    ev = n(373599);
let eC = function (e) {
        let { personalizedResults: t, label: n } = e,
            l = n ?? R.intl.string(R.t.NSv5KV);
        return (0, s.jsxs)("div", {
            className: ev.L,
            children: [
                (0, s.jsx)(m.D, { variant: "heading-lg/semibold", children: l }),
                t &&
                    (0, s.jsx)(ef.m, {
                        text: R.intl.string(R.t["3taPdj"]),
                        position: "top",
                        "aria-label": R.intl.string(R.t["3taPdj"]),
                        children: (0, s.jsx)(eE.D, {
                            onClick: () => (0, ex.A)(eA.A.getArticleURL(eg.MVz.DATA_USED_FOR_RECOMMENDED)),
                            className: ev.s,
                            children: (0, s.jsx)(ep.CircleInformationIcon, { size: "sm" }),
                        }),
                    }),
            ],
        });
    },
    eb = [],
    ey = function (e) {
        let {
                isLoading: t,
                title: n,
                sortedSkuIds: l,
                numVisibleItems: r,
                tab: i,
                buttonContainerClassName: u,
                orbsSupportedOnly: c,
            } = e,
            d = (0, q.bG)([Z.default], () => Z.default.getCurrentUser()),
            m = (0, er.Mk)(i),
            h = (0, eh.yB)("FeedBlock"),
            {
                sortType: f,
                setSortType: x,
                orderedSkuIds: A,
                sortOptions: v,
                shuffleProducts: C,
                showRecommendationOption: b,
            } = (function (e) {
                let { sortedSkuIds: t } = e,
                    n = (0, q.bG)([em.A], () => em.A.hasConsented(eg.YAq.PERSONALIZATION)),
                    l = a.useMemo(() => t?.[Y.RECOMMENDED] ?? [], [t]),
                    r = a.useMemo(() => t?.[Y.POPULAR] ?? [], [t]),
                    s = l.length > 0 && n,
                    [i, o] = a.useState(s ? Y.RECOMMENDED : Y.POPULAR),
                    u = a.useCallback(() => {
                        o(Y.RANDOM);
                    }, []),
                    c = a.useMemo(() => (i === Y.RECOMMENDED ? l : i === Y.POPULAR ? r : []), [i, l, r]);
                return {
                    sortType: i,
                    setSortType: o,
                    orderedSkuIds: c,
                    sortOptions: a.useMemo(() => {
                        let e = [
                            { value: Y.POPULAR, label: R.intl.string(R.t.Y68e5p) },
                            { value: Y.RECENT, label: R.intl.string(R.t["51Bhiz"]) },
                            { value: Y.PRICE_LOW_TO_HIGH, label: R.intl.string(R.t.m8RVU2) },
                        ];
                        return (s && e.unshift({ value: Y.RECOMMENDED, label: R.intl.string(R.t.zPWgFG) }), e);
                    }, [s]),
                    showRecommendationOption: s,
                    shuffleProducts: u,
                };
            })({ sortedSkuIds: l }),
            y = f === Y.RANDOM,
            [L, _] = a.useState(0),
            S = `${f}:${!0 === c}:${L}`,
            [I, N] = a.useState({ key: S, extra: 0 }),
            k = I.key === S ? I.extra : 0;
        I.key !== S && N({ key: S, extra: 0 });
        let {
                skuIds: T,
                isLoading: D,
                hasMore: w,
            } = (function (e) {
                let { sortType: t, orbsSupportedOnly: n, numVisibleItems: l, shuffleNonce: r } = e,
                    s = a.useMemo(
                        () =>
                            (function (e, t) {
                                if (e === Y.RANDOM) return { randomize: !0 };
                                if (t && e === Y.POPULAR) return { randomize_daily: !0 };
                                let n = ed[e];
                                return null == n ? null : { sort_type: n.sortType, sort_direction: n.sortDirection };
                            })(t, !0 === n),
                        [t, n],
                    ),
                    i = t === Y.RANDOM,
                    o = l > 0 && null != s && null != s ? `${JSON.stringify(s)}:${!0 === n}` : null,
                    u = null == o ? null : `${o}:${i ? r : ""}:${l}`,
                    [c, d] = a.useState(null);
                if (
                    (a.useEffect(() => {
                        if (null == u || null == s) return;
                        let e = !1;
                        return (
                            (0, ec.$)({
                                item_types: [],
                                colors: [],
                                themes: [],
                                orbs_eligible: !0 === n || void 0,
                                offset: 0,
                                limit: l + (i ? 32 : 8),
                                ...s,
                                published_collections_only: !0,
                            })
                                .then((t) => {
                                    e ||
                                        d({
                                            key: u,
                                            sortIdentityKey: o,
                                            skuIds: t.skus ?? [],
                                            hasMore: t.pagination?.has_more === !0,
                                        });
                                })
                                .catch(() => {
                                    e || d({ key: u, sortIdentityKey: o, skuIds: [], hasMore: !1 });
                                }),
                            () => {
                                e = !0;
                            }
                        );
                    }, [u, o, i, s, n, l]),
                    null == u)
                )
                    return { skuIds: null, isLoading: !1, hasMore: !1 };
                let m = null != c && c.sortIdentityKey === o ? c : null;
                return { skuIds: m?.skuIds ?? null, isLoading: c?.key !== u, hasMore: m?.hasMore ?? !1 };
            })({ sortType: f, orbsSupportedOnly: c, numVisibleItems: r + k, shuffleNonce: L }),
            P = T ?? (D ? eb : A),
            M = a.useMemo(() => P.slice(0, r + k + (y ? 32 : 8)), [P, r, k, y]),
            B = (0, en.hv)(M, { needsCategory: !1 }),
            G = (0, ee.c)("feed_block"),
            F = (0, et.p)(),
            V = a.useMemo(() => {
                let e = new Set();
                return M.filter((t) => {
                    let n = B[t];
                    if (
                        n?.state === "error" ||
                        (!G && t === z.j.PREMIUM_TIER_2_1_DAY) ||
                        (n?.product != null && 0 === F([n.product]).length)
                    )
                        return !1;
                    let l = n?.product?.storeListingId;
                    if (null != l) {
                        if (e.has(l)) return !1;
                        e.add(l);
                    }
                    return !0;
                });
            }, [M, B, G, F]),
            K = a.useMemo(
                () =>
                    !D &&
                    M.every((e) => {
                        let t = B[e]?.state;
                        return "ready" === t || "error" === t;
                    }),
                [D, M, B],
            ),
            W = !y && w && k < 16,
            eo = r - V.length;
        if (K && eo > 0 && W) {
            let e = Math.min(16, k + eo + 8);
            e !== k && N({ key: S, extra: e });
        }
        let eu = (0, q.bG)([Q.Ay], () => Q.Ay.useReducedMotion),
            ef = (0, q.bG)([J.A], () => J.A.isFocused()),
            eE = !eu && ef,
            {
                animationPhase: ep,
                startAnimation: ex,
                signalDataReady: eA,
            } = (() => {
                let [e, t] = a.useState("mounted"),
                    [n, l] = a.useState(!1),
                    r = a.useRef(null),
                    s = a.useRef(!1),
                    i = a.useRef(null);
                (a.useEffect(() => {
                    if (n && "finished" === e) {
                        if (null !== r.current) {
                            let e = r.current;
                            if (
                                e.tabIndex >= 0 ||
                                (0, ea.vq)(e, HTMLButtonElement) ||
                                (0, ea.vq)(e, HTMLAnchorElement) ||
                                (0, ea.vq)(e, HTMLInputElement) ||
                                (0, ea.vq)(e, HTMLSelectElement) ||
                                (0, ea.vq)(e, HTMLTextAreaElement)
                            )
                                e.focus();
                            else {
                                let t = e.querySelector(
                                    'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [role="combobox"], [role="button"]',
                                );
                                t?.focus();
                            }
                        }
                        l(!1);
                    }
                }, [e, n]),
                    a.useEffect(
                        () => () => {
                            null != i.current && clearTimeout(i.current);
                        },
                        [],
                    ));
                let o = a.useCallback((e) => {
                    ((s.current = !1),
                        null != i.current && (clearTimeout(i.current), (i.current = null)),
                        t(e ? "shuffle-in" : "sort-in"),
                        setTimeout(() => t("finished"), e ? 200 : 300));
                }, []);
                return {
                    animationPhase: e,
                    startAnimation: a.useCallback(
                        (e) => {
                            let { isShuffling: n, onOutroComplete: a, returnRef: u, holdIntroUntilReady: c = !1 } = e;
                            (u?.current != null && ((r.current = u.current), l(!0)),
                                (s.current = !1),
                                null != i.current && (clearTimeout(i.current), (i.current = null)),
                                t(n ? "shuffle-out" : "sort-out"),
                                setTimeout(
                                    () => {
                                        if ((a(), n && c)) {
                                            ((s.current = !0), (i.current = setTimeout(() => o(!0), 1e3)));
                                            return;
                                        }
                                        o(n);
                                    },
                                    n ? 250 : 300,
                                ));
                        },
                        [o],
                    ),
                    signalDataReady: a.useCallback(() => {
                        s.current && o(!0);
                    }, [o]),
                };
            })();
        a.useEffect(() => {
            K && eA();
        }, [K, eA]);
        let ev = (0, p.uM)(),
            ey = ev?.sessionId ?? "",
            { analyticsLocations: eL } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_POPULAR_PICKS),
            e_ = a.useRef(null),
            eS = a.useRef(null),
            [eI, eN] = a.useState(!1),
            ek = a.useCallback(
                (e) => {
                    (eN(!1),
                        ex({ isShuffling: !1, onOutroComplete: () => x(e), returnRef: eS }),
                        E.default.track(eg.HAw.COLLECTIBLES_SHOP_FEED_SORT_CHANGED, {
                            page_session_id: ey,
                            sort_type: e,
                        }));
                },
                [ex, x, ey],
            );
        return null == d
            ? null
            : (0, s.jsx)(U.f5, {
                  value: eL,
                  children: (0, s.jsxs)("div", {
                      className: o()($.lD, $.YB),
                      children: [
                          (0, s.jsxs)("div", {
                              className: $.$6,
                              children: [
                                  (0, s.jsx)(eC, { label: n, personalizedResults: b }),
                                  (0, s.jsxs)("div", {
                                      className: o()($.IE, { [eh.jP]: h }),
                                      children: [
                                          (0, s.jsxs)("div", {
                                              className: $.gd,
                                              children: [
                                                  (0, s.jsx)(j.E, {
                                                      variant: "body-md/medium",
                                                      children: R.intl.string(R.t.uaX705),
                                                  }),
                                                  (0, s.jsx)("div", {
                                                      className: o()(u, $.pI),
                                                      ref: eS,
                                                      children: (0, s.jsx)(X.l, {
                                                          label: R.intl.string(R.t.uaX705),
                                                          hideLabel: !0,
                                                          options: v,
                                                          onSelectionChange: ek,
                                                          formatOption: (e) => {
                                                              let { label: t, value: n } = e;
                                                              return { id: n, label: t, value: n };
                                                          },
                                                          value: f,
                                                          selectionMode: "single",
                                                          fullWidth: !0,
                                                      }),
                                                  }),
                                              ],
                                          }),
                                          (0, s.jsx)("div", {
                                              className: u,
                                              children: (0, s.jsx)(g.$, {
                                                  variant: "secondary",
                                                  text: R.intl.string(R.t.X3tnc4),
                                                  buttonRef: e_,
                                                  onClick: function () {
                                                      (eN(!0),
                                                          ex({
                                                              isShuffling: !0,
                                                              onOutroComplete: () => {
                                                                  (C(), _((e) => e + 1));
                                                              },
                                                              returnRef: e_,
                                                              holdIntroUntilReady: !0,
                                                          }),
                                                          E.default.track(
                                                              eg.HAw.COLLECTIBLES_SHOP_FEED_SHUFFLE_CLICKED,
                                                              { page_session_id: ey },
                                                          ));
                                                  },
                                                  disabled: ep !== ei.MOUNTED && ep !== ei.FINISHED,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(O.A, {
                                      "aria-live": "polite",
                                      role: "status",
                                      children: eI && ep === ei.FINISHED ? R.intl.string(R.t["3Pml0e"]) : "",
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: $.hm,
                              children: t
                                  ? (0, s.jsx)(s.Fragment, {
                                        children: [...Array(12)].map((e, t) => (0, s.jsx)(es.A, {}, t + 1)),
                                    })
                                  : eE && ep === ei.SHUFFLE_OUT
                                    ? [...Array(r)].map((e, t) =>
                                          (0, s.jsx)(
                                              "div",
                                              { className: $.Z2, children: (0, s.jsx)(es.A, {}) },
                                              `shuffle-placeholder-${t}`,
                                          ),
                                      )
                                    : D && null == T
                                      ? (0, s.jsx)(s.Fragment, {
                                            children: [...Array(12)].map((e, t) => (0, s.jsx)(es.A, {}, t + 1)),
                                        })
                                      : V.slice(0, r).map((e, t) => {
                                            let n;
                                            return (
                                                eE &&
                                                    (ep === ei.SORT_OUT
                                                        ? (n = $.tz)
                                                        : ep === ei.SHUFFLE_IN
                                                          ? (n = $.aS)
                                                          : ep === ei.SORT_IN && (n = $.F7)),
                                                (0, s.jsx)(
                                                    p.R9,
                                                    {
                                                        newValue: {
                                                            tilePosition: t,
                                                            pageSection: "popular picks",
                                                            categoryPosition: 2,
                                                        },
                                                        children: (0, s.jsx)("div", {
                                                            className: n,
                                                            children: (0, s.jsx)(el.A, {
                                                                skuId: e,
                                                                hideStaticBundleBackgroundAsset: !0,
                                                                prioritizedCurrency: m,
                                                            }),
                                                        }),
                                                    },
                                                    e,
                                                )
                                            );
                                        }),
                          }),
                      ],
                  }),
              });
    };
var eL = n(831259),
    e_ = n(821609),
    eS = n(890856),
    eI = n(408278),
    eN = n(789645),
    ek = n(976860),
    ej = n(758836),
    eO = n(49999),
    eT = n(818348),
    eR = n(53776),
    eD = n(196064);
let ew = "GAME_SERVER_HOSTING_BANNER";
function eP(e) {
    let { gameServerHostingBannerBlock: t, tab: n } = e,
        l = (0, p.uM)(),
        r = a.useRef(null),
        i = a.useRef(!1),
        u = a.useRef(null),
        [d, f] = a.useState(!1),
        x = a.useCallback(
            (e) => {
                E.default.track(eg.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: l?.sessionId,
                    page_type: n,
                    page_category: l?.pageCategory,
                    page_section: l?.pageSection,
                    tile_type: ew,
                    cta_name: e,
                });
            },
            [l?.sessionId, l?.pageCategory, l?.pageSection, n],
        ),
        A = a.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    x("go_to_game_server_hosting"),
                    (0, ek.pX)(eg.BVt.COLLECTIBLES_SHOP_WITH_TAB(ej.G2.GAME_SERVERS)));
            },
            [x],
        ),
        v = a.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    x("dismiss"),
                    f(!0),
                    !0 === t.isDismissible &&
                        (0, h.d6)(c.M.COLLECTIBLES_SHOP_GAME_SERVER_HOSTING_BANNER, {
                            dismissAction: eO.i.USER_DISMISS,
                        }));
            },
            [x, t.isDismissible],
        ),
        C = a.useCallback(
            (e) => {
                !i.current &&
                    (e && null === u.current
                        ? (u.current = setTimeout(() => {
                              ((i.current = !0),
                                  (u.current = null),
                                  E.default.track(eg.HAw.COLLECTIBLES_TILE_IMPRESSION, {
                                      collectibles_shop_session_id: l?.sessionId,
                                      page_type: n,
                                      page_category: l?.pageCategory,
                                      page_section: l?.pageSection,
                                      type: ew,
                                  }));
                          }, 1e3))
                        : e || null === u.current || (clearTimeout(u.current), (u.current = null)));
            },
            [l?.sessionId, l?.pageCategory, l?.pageSection, n],
        );
    return (a.useEffect(
        () => () => {
            null !== u.current && (clearTimeout(u.current), (u.current = null));
        },
        [],
    ),
    d)
        ? null
        : (0, s.jsx)(e_.N, {
              theme: eT.NJ.DARK,
              children: (e) =>
                  (0, s.jsx)(eL.L, {
                      innerRef: r,
                      onChange: C,
                      threshold: 0,
                      children: (0, s.jsx)("div", {
                          ref: r,
                          className: o()(eD.YB, e),
                          children: (0, s.jsxs)(eS.s, {
                              className: eD.kL,
                              onClick: A,
                              "aria-label": R.intl.string(eR.default["34GMP9"]),
                              children: [
                                  (0, s.jsx)("img", {
                                      className: eD.Qw,
                                      src: "https://cdn.discordapp.com/media/v1/game-server-hosting/662112ac36b41888e634e936922e026acfe45e45ff89ac18337a86639ec30350",
                                      alt: "",
                                      "aria-hidden": !0,
                                  }),
                                  (0, s.jsx)("div", { className: eD.f5, "aria-hidden": !0 }),
                                  !0 === t.isDismissible &&
                                      (0, s.jsx)("div", {
                                          className: eD.b,
                                          children: (0, s.jsx)(eI.K, {
                                              size: "sm",
                                              variant: "overlay-secondary",
                                              icon: eN.XSmallIcon,
                                              onClick: v,
                                              "aria-label": R.intl.string(R.t.WAI6xu),
                                          }),
                                      }),
                                  (0, s.jsx)("div", {
                                      className: eD.jE,
                                      children: (0, s.jsxs)("div", {
                                          className: eD.rF,
                                          children: [
                                              (0, s.jsxs)("div", {
                                                  className: eD.Z,
                                                  children: [
                                                      (0, s.jsx)(m.D, {
                                                          className: eD.R_,
                                                          variant: "heading-xl/semibold",
                                                          color: "text-strong",
                                                          children: R.intl.string(eR.default["34GMP9"]),
                                                      }),
                                                      (0, s.jsx)(j.E, {
                                                          className: eD.h_,
                                                          variant: "body-md/medium",
                                                          color: "none",
                                                          lineClamp: 2,
                                                          children: R.intl.string(eR.default.xMpGuO),
                                                      }),
                                                  ],
                                              }),
                                              (0, s.jsx)(g.$, {
                                                  variant: "overlay-primary",
                                                  text: R.intl.string(R.t.jVcuVY),
                                                  onClick: A,
                                              }),
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                      }),
                  }),
          });
}
var eM = n(251571),
    eB = n(172218),
    eH = n(28863),
    eU = n(212407),
    eG = n(815280),
    eF = n(9530);
let e$ = function (e) {
    let { immersiveBannerBlock: t, onVisibilityChange: n } = e,
        l = (0, eB.K)(
            (e) => {
                n?.(e);
            },
            0.33,
            null != n,
        ),
        { bannerUrl: r, bannerAnimatedUrl: a } = (0, eU.qY)(t),
        i = null != t.textColor ? { color: t.textColor } : void 0,
        o = null != t.body && "" !== t.body,
        u = null != t.helpCenterUrl && "" !== t.helpCenterUrl;
    return (0, s.jsxs)("div", {
        ref: l,
        className: eF.BX,
        children: [
            (0, s.jsx)("div", {
                className: eF.vK,
                children: null != r && (0, s.jsx)(eG.A, { bannerStatic: r, bannerAnimated: a }),
            }),
            (0, s.jsx)("div", {
                className: eF.HQ,
                children: (0, s.jsxs)("div", {
                    className: eF.Yn,
                    children: [
                        null != t.endTime ? (0, s.jsx)(w, { endDate: t.endTime, size: "lg" }) : null,
                        (0, s.jsx)(m.D, {
                            variant: "heading-xxl/semibold",
                            className: eF.DD,
                            color: "text-strong",
                            style: { ...i },
                            children: t.title,
                        }),
                        o || u
                            ? (0, s.jsxs)(j.E, {
                                  variant: "body-md/medium",
                                  style: { ...i },
                                  children: [
                                      o && t.body,
                                      o && u && " ",
                                      u &&
                                          (0, s.jsx)(eH.Anchor, {
                                              href: t.helpCenterUrl,
                                              className: eF.CU,
                                              style: { ...i },
                                              children: R.intl.string(R.t.O7ADgv),
                                          }),
                                  ],
                              })
                            : null,
                    ],
                }),
            }),
        ],
    });
};
var eV = n(151869),
    eK = n(590180),
    eW = n(313276),
    ez = n(206077),
    eY = n(554661);
function eq(e) {
    return e.skuId;
}
function eX(e) {
    let { product: t, index: n, shelfName: l, prioritizedCurrency: r, listItemProps: a } = e;
    return (0, s.jsx)(p.R9, {
        newValue: { tilePosition: n, pageSection: l, categoryPosition: 2 },
        children: (0, s.jsx)(el.A, { skuId: t.skuId, prioritizedCurrency: r, listItemProps: a }),
    });
}
let eQ = function (e) {
    let { shelf: t, handleTransition: n, tab: l } = e,
        r = (0, q.bG)([Z.default], () => Z.default.getCurrentUser()),
        i = (0, er.Mk)(l),
        u = (0, q.bG)([eK.A], () => (null != t.categorySkuId ? eK.A.getCategory(t.categorySkuId) : void 0)),
        c = (0, eW.A)(),
        d = a.useMemo(() => c(t.rankedSkuIds), [t.rankedSkuIds, c]),
        h = (0, ez.X)(d),
        { analyticsLocations: f } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_SHELF),
        E = a.useMemo(() => h.filter((e) => null != eK.A.getCategoryForProduct(e.skuId)), [h]),
        p = a.useCallback(() => {
            n({
                sourceButton: "shelf block see all",
                categorySkuId: t.categorySkuId ?? void 0,
                isInternalShopDeeplink: !0,
                isOrbsExclusive: u?.isOrbsExclusive === !0 && l !== ej.G2.ORBS,
            });
        }, [t.categorySkuId, u, n, l]);
    if (null == r || 0 === h.length) return null;
    let x = t.buttonText ?? R.intl.formatToPlainString(R.t.bc9RBE, { category_name: t.name }),
        A = t.showButton,
        v = t.desktopBackgroundImage,
        C = null != v;
    return (0, s.jsx)(U.f5, {
        value: f,
        children: (0, s.jsxs)("div", {
            className: o()(eY.mu, $.YB, C ? eY.VA : eY.Ti),
            children: [
                C && (0, s.jsx)("img", { className: eY.iL, src: v, alt: "", "aria-hidden": !0 }),
                (0, s.jsxs)("div", {
                    className: eY.Qs,
                    children: [
                        (0, s.jsxs)("div", {
                            className: eY.wx,
                            children: [
                                (0, s.jsx)(m.D, {
                                    variant: "heading-lg/semibold",
                                    style: C ? { color: t.titleColor ?? "#ffffff" } : void 0,
                                    children: t.name,
                                }),
                                A &&
                                    (0, s.jsx)(g.$, {
                                        variant: C ? "overlay-primary" : "secondary",
                                        text: x,
                                        onClick: p,
                                    }),
                            ],
                        }),
                        (0, s.jsx)(eV.A, {
                            gap: "xl",
                            edgeFade: C ? "sm" : void 0,
                            items: E,
                            getItemKey: eq,
                            maintainFocusOnReorder: !0,
                            renderItem: (e, n, l) =>
                                (0, s.jsx)(
                                    eX,
                                    {
                                        product: e,
                                        index: l,
                                        shelfName: t.name,
                                        prioritizedCurrency: i,
                                        listItemProps: n,
                                    },
                                    e.skuId,
                                ),
                        }),
                    ],
                }),
            ],
        }),
    });
};
var eZ = n(918467),
    eJ = n(604913),
    e0 = n(223311),
    e1 = n(65238),
    e2 = n(643306),
    e5 = n(39196),
    e8 = n(808598),
    e3 = n(686471),
    e6 = n(331322),
    e9 = n(773669),
    e7 = n(258369),
    e4 = n(93955),
    te = n(251256),
    tt = n(60140),
    tn = n(602051),
    tl = n(268270);
function tr(e) {
    let { promotion: t, heroBlockRecord: n, heroLogo: l, logoDisplayConfig: r, collectionId: a, isLoading: i } = e;
    return i
        ? (0, s.jsx)("div", { className: tl.Hw })
        : (0, s.jsxs)("div", {
              className: tl.Hw,
              children: [
                  (0, s.jsxs)("div", {
                      className: tl.Wq,
                      children: [
                          null != l &&
                              (0, s.jsx)("img", {
                                  className: tl.rm,
                                  draggable: !1,
                                  src: l,
                                  alt: n.name,
                                  style: r?.toDesktopStyles(),
                              }),
                          null != n.title &&
                              (0, s.jsx)(m.D, {
                                  variant: "heading-xxl/semibold",
                                  color: "text-strong",
                                  children: n.title,
                              }),
                          null != n.summary &&
                              "" !== n.summary &&
                              (0, s.jsx)(e6.B, {
                                  onClick: (e) => (0, e7.h)(e, t, tn.S.HOME),
                                  children: (0, s.jsx)(j.E, {
                                      variant: "body-sm/normal",
                                      className: o()(tl.Tm, tl.vd),
                                      style: { color: null != n.bannerTextColor ? n.bannerTextColor : void 0 },
                                      children: n.summary,
                                  }),
                              }),
                      ],
                  }),
                  (0, s.jsx)(e4.A, { collectionId: a, variant: "condensed", surface: tn.S.HOME }),
              ],
          });
}
let ts = function (e) {
        let { promotion: t, heroBlock: n, isLoading: l, handleTransition: r, tab: i } = e,
            u = (0, q.bG)([Z.default], () => Z.default.getCurrentUser()),
            c = (0, q.bG)([e9.default], () => e9.default.locale),
            d = (0, p.uM)(),
            { analyticsLocations: m } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_HERO),
            g = a.useMemo(() => (0, e5.HF)(t, n), [t, n]),
            h = a.useMemo(() => (0, e5.O8)(t, n, i, c), [t, n, i, c]),
            {
                bannerDisplayConfig: f,
                logoDisplayConfig: x,
                heroLogo: A,
                heroBannerStatic: v,
                heroBannerAnimated: C,
            } = (0, eU.Kk)(h),
            b = f?.responsive ?? !1,
            y = f?.backgroundStyle;
        function L() {
            (r?.({
                sourceButton: "shop latest category hero",
                categorySkuId: h.categorySkuId,
                isInternalShopDeeplink: !0,
            }),
                E.default.track(eg.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: d?.sessionId,
                    sku_id: h.categorySkuId,
                    page_type: i,
                    page_section: d?.pageSection,
                    page_category: d?.pageCategory,
                    cta_name: "shop latest category hero button",
                }),
                (0, e7.l)(t, tn.S.HOME, tn.Z.VIEW_ALL_ITEMS_CLICKED));
        }
        return null == u || null == g
            ? null
            : (0, s.jsx)(U.f5, {
                  value: m,
                  children: (0, s.jsxs)("div", {
                      className: tl.os,
                      children: [
                          (0, s.jsx)("div", {
                              className: o()(tl.vK, { [tl.no]: b }),
                              style: null != y ? { background: y } : void 0,
                              children: null != v && (0, s.jsx)(eG.A, { bannerStatic: v, isResponsive: b }),
                          }),
                          (0, s.jsxs)("div", {
                              className: tl.xX,
                              children: [
                                  (0, s.jsx)("div", {
                                      className: tl.zl,
                                      style: null != y ? { background: y } : void 0,
                                      children:
                                          null != v &&
                                          (0, s.jsx)(eG.A, { bannerStatic: v, bannerAnimated: C, isResponsive: b }),
                                  }),
                                  (0, s.jsxs)("div", {
                                      className: tl.mz,
                                      children: [
                                          (0, s.jsx)(e_.N, {
                                              theme: eg.NJ8.DARK,
                                              children: (e) =>
                                                  (0, s.jsxs)("div", {
                                                      className: e,
                                                      children: [
                                                          (0, s.jsx)("div", {
                                                              className: tl.bC,
                                                              children: (0, s.jsx)(tr, {
                                                                  promotion: t,
                                                                  heroBlockRecord: h,
                                                                  heroLogo: A,
                                                                  logoDisplayConfig: x,
                                                                  collectionId: n.categorySkuId,
                                                                  isLoading: l,
                                                              }),
                                                          }),
                                                          (0, s.jsx)(te.A, {
                                                              title: R.intl.string(R.t.Pla5Vk),
                                                              buttonText: R.intl.string(R.t.xYKa1T),
                                                              onButtonClick: L,
                                                              className: tl.ti,
                                                          }),
                                                      ],
                                                  }),
                                          }),
                                          (0, s.jsx)(tt.A, {
                                              heroBlockRecord: h,
                                              tab: i,
                                              isBlockLoading: l,
                                              layout: "hscroll",
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  }),
              });
    },
    ta = (e) => {
        let { heroBlock: t, handleTransition: n, tab: l } = e,
            r = (0, e0.A)(eg.FYj),
            a = (0, q.bG)([eZ.A], () => {
                let e = eZ.A.getFetchState(eg.FYj);
                return null == e || "loading" === e;
            }),
            { collectionPromotion: i, handlePromotionEnd: o } = (0, e2.A)(l === ej.G2.HOME ? t.categorySkuId : void 0),
            u = (function (e, t, n) {
                return null != t
                    ? {
                          type:
                              t.type === eJ.hE.COLLECTION_SEQUENCED_OFFER
                                  ? "COLLECTION_SEQUENCED_OFFER"
                                  : "COLLECTION_SALE",
                          collectionPromotion: t,
                      }
                    : null != e &&
                        null != (0, e1.XF)(e) &&
                        null != e.rewardStatus &&
                        (0, e5.HF)(e, n)?.subtype === eJ.h5.TAKEOVER &&
                        (null == e.endsAt || null != (0, e8.X)(e.endsAt))
                      ? { type: "COLLECT_AND_CLAIM_TAKEOVER", promotion: e }
                      : null;
            })(r, i, t);
        switch (u?.type) {
            case "COLLECTION_SALE":
            case "COLLECTION_SEQUENCED_OFFER":
                return (0, s.jsx)(e3.A, {
                    heroBlock: t,
                    collectionPromotion: u.collectionPromotion,
                    handleTransition: n,
                    tab: l,
                    onPromotionEnd: o,
                });
            case "COLLECT_AND_CLAIM_TAKEOVER":
                return (0, s.jsx)(ts, {
                    promotion: u.promotion,
                    isLoading: !1,
                    handleTransition: n,
                    heroBlock: t,
                    tab: l,
                });
            default:
                return (0, s.jsx)(eM.A, { isLoading: a && null == r, handleTransition: n, heroBlock: t, tab: l });
        }
    };
var ti = n(700444),
    to = n(199510),
    tu = n.n(to),
    tc = n(575593),
    td = n(531142),
    tm = n(559106),
    tg = n(765671),
    th = n(713517),
    tf = n(161918),
    tE = n(597783),
    tp = n(536572),
    tx = n(929283),
    tA = n(171934);
let tv = { standalonePreview: !0 },
    tC = [
        "1212569433839636530",
        "1144308439720394944",
        "1462116613674373345",
        "1462116613632426014",
        "1432550258134487124",
        "1516559294819074088",
        "1432550258239602810",
        "1459194821255237723",
        "1495805817792761976",
        "1212570343567261736",
        "1271174640026255380",
        "1432550258730078258",
        "1538990902306152558",
        "1287835633787732070",
        "1538991362601656420",
        "1404558257174876300",
        "1256321669467865088",
        "1271174732577767626",
        "1402472280642289775",
        "1483911783268876489",
        "1287835633615765524",
        "1545191258564075630",
        "1354894010522800158",
        "1333866045236314327",
        "1533914517329678408",
        "1519795013586911452",
        "1531405732174626986",
        "1516559585601786028",
    ];
function tb(e) {
    let t,
        n,
        { config: l, baseLeft: r, peaking: i, transitioning: o, product: u, item: c } = e,
        d = (0, q.bG)([Z.default], () => Z.default.getCurrentUser()),
        m = a.useRef(null),
        { isHoveringOrFocusing: g } = (0, th.A)(m);
    !(function (e, t) {
        let n = (0, tf.Mk)()?.tab,
            { handleCardVisibilityChange: l } = (0, tE.Z)(e, n, "jumble product");
        a.useEffect(() => {
            l(t);
        }, [t, l]);
    })(u.skuId, i);
    let h = (0, tf.Mk)()?.tab,
        f = (0, p.uM)(),
        x = a.useCallback(() => {
            E.default.track(eg.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                collectibles_shop_session_id: f?.sessionId,
                sku_id: u.skuId,
                page_type: h,
                page_section: f?.pageSection,
                page_category: f?.pageCategory,
                tile_type: "JUMBLE_PRODUCT",
                tile_position: String(f?.tilePosition),
            });
        }, [u.skuId, h, f]),
        A = (0, er.ql)(u, H.A.COLLECTIBLES_SHOP_TRANSITION_JUMBLE_ITEM, x);
    return (0, s.jsx)("div", {
        ref: m,
        className: tA.LY,
        style:
            ((t = o ? l.transitionOffsetLeft : 0),
            (n = o ? -window.innerHeight - 384 - l.verticalOffset : l.verticalOffset),
            {
                bottom: 0,
                left: r + l.horizontalJitter,
                transform: `translate(${t}px, ${n}px) rotate(${l.rotation}deg)`,
                transitionDelay: l.transitionDelay,
                transitionDuration: l.transitionDuration,
            }),
        children: (0, s.jsx)(eE.D, {
            onClick: A,
            "aria-label": (0, tp.s7)(u),
            className: tA.vk,
            children: (0, s.jsx)(tx.i, { item: c, className: tA.my, user: d, isHighlighted: g }),
        }),
    });
}
function ty(e) {
    let { peaking: t, transitioning: n } = e,
        { ref: l, width: r } = (0, tg.Ay)(),
        [i] = a.useState(() =>
            tu()(tC).map((e) => ({
                skuId: e,
                verticalOffset: -12 + 36 * Math.random(),
                rotation: -24 + 48 * Math.random(),
                horizontalJitter: -(20 * Math.random()),
                transitionOffsetLeft: -20 - 35 * Math.random(),
                transitionDelay: `${Math.random() / 3}s`,
                transitionDuration: `${800 - 200 * Math.random()}ms`,
            })),
        ),
        u = (0, en.hv)(tC, { needsCategory: !1, flattenVariants: !0 }),
        c = a.useMemo(() => {
            let e = i.filter((e) => {
                let t = u[e.skuId]?.product;
                return t?.items[0] != null && t.type === tc.R.AVATAR_DECORATION;
            });
            return e.length > 0 ? e : i;
        }, [i, u]),
        d = a.useMemo(() => {
            if (null == r || r <= 0) return [];
            let e = Math.max(1, Math.floor(r / 130)),
                t = r / e;
            return Array.from({ length: e }, (e, n) => ({ config: c[n % c.length], baseLeft: n * t }));
        }, [r, c]);
    return (0, s.jsx)("div", {
        ref: l,
        className: o()(tA.rA, { [tA.Kb]: t }),
        children: (0, s.jsx)(er.v3.Provider, {
            value: tv,
            children: (0, s.jsx)(td.g.Provider, {
                value: !0 === n || !0 !== t,
                children: d.map((e, l) => {
                    let r,
                        { config: a, baseLeft: i } = e,
                        o = u[a.skuId]?.product ?? eK.A.getProduct(a.skuId),
                        c = null != (r = o?.items[0]) && o?.type === tc.R.AVATAR_DECORATION ? r : null;
                    if (null == o || null == c) return null;
                    let d = a.skuId + l;
                    return (0, s.jsx)(
                        p.R9,
                        {
                            newValue: { pageSection: "transition_jumble", tilePosition: l },
                            children: (0, s.jsx)(tb, {
                                config: a,
                                baseLeft: i,
                                peaking: t,
                                transitioning: n,
                                product: o,
                                item: c,
                            }),
                        },
                        d,
                    );
                }),
            }),
        }),
    });
}
function tL() {
    return (0, s.jsx)("div", { className: o()(tA.I2, tA.F$) });
}
function t_(e) {
    let { isVisible: t, transitioning: n } = e,
        l = a.useRef(null);
    return (0, s.jsx)(tm.xp, {
        containerRef: l,
        children: (0, s.jsx)("div", {
            className: o()(tA.I2, tA.MU),
            ref: l,
            children: (0, s.jsx)(ty, { peaking: t, transitioning: n }),
        }),
    });
}
var tS = n(815021),
    tI = n(44724);
let tN = function (e) {
        let { wideBannerBlock: t, tab: n } = e,
            l = eK.A.getCategoryByStoreListingId(t.categoryStoreListingId),
            r = a.useRef(null),
            i = a.useRef(null),
            [u, d] = a.useState(),
            [f, x] = a.useState(!1),
            A = a.useId();
        a.useEffect(() => {
            let e = i.current;
            if (null != e)
                return (
                    e.complete ? t() : (e.onload = t),
                    () => {
                        e.onload = null;
                    }
                );
            function t() {
                null != e && e.naturalWidth > 0 && e.naturalHeight > 0 && d(1080 * (e.naturalHeight / e.naturalWidth));
            }
        }, []);
        let v = l?.skuId ?? "",
            { handleCardVisibilityChange: C } = (0, tE.Z)(v, "home", "marketing wide banner"),
            b = (0, p.uM)(),
            { bannerURL: y } = (0, eU.w$)(t),
            L = n === ej.G2.ORBS,
            _ = null != t.ctaRoute && "" !== t.ctaRoute,
            S = !0 !== t.disableCta && ((null != t.ctaText && "" !== t.ctaText) || _),
            I = null != t.logoURL && "" !== t.logoURL,
            N = a.useCallback(() => {
                if ((x(!0), t.isDismissible)) {
                    let e = t.dismissibleContentVersion ?? 0;
                    (0, h.$l)(c.M.COLLECTIBLES_SHOP_WIDE_BANNER, e, { dismissAction: eO.i.USER_DISMISS });
                }
            }, [t.isDismissible, t.dismissibleContentVersion]),
            k = a.useCallback(
                (e) => {
                    E.default.track(eg.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                        collectibles_shop_session_id: b?.sessionId,
                        sku_id: v,
                        page_type: n,
                        page_section: b?.pageSection,
                        page_category: b?.pageCategory,
                        tile_type: "WIDE_BANNER",
                        tile_position: String(b?.tilePosition),
                        cta_name: e,
                    });
                },
                [b, v, n],
            ),
            O = a.useCallback(
                function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
                    if ((k(e), null != t.ctaRoute && "" !== t.ctaRoute)) {
                        let e = t.ctaRoute;
                        if (e.includes("game-shop")) {
                            let t = e.match(/\/channels\/([0-9]+)\/game-shop\/([0-9]+)/);
                            if (null != t) {
                                let e = t[1],
                                    n = parseInt(t[2], 10);
                                (0, tI.default)({ guildId: e, pageIndex: n });
                            }
                        } else (0, ek.pX)(e);
                    }
                },
                [t.ctaRoute, k],
            );
        if (null == y || f) return null;
        let T = o()($.nM, $.Tq, $.TS, $.YB, { [$._1]: L, [$.vb]: _ }),
            D = (0, s.jsxs)(s.Fragment, {
                children: [
                    t.isDismissible &&
                        (0, s.jsx)("div", {
                            className: $.Mh,
                            children: (0, s.jsx)(tS.J, {
                                size: "sm",
                                onClick: (e) => {
                                    (e.stopPropagation(), N());
                                },
                                "aria-label": R.intl.string(R.t.WAI6xu),
                            }),
                        }),
                    (0, s.jsx)("div", {
                        className: o()($.zK, { [$._1]: L }),
                        style: null != u ? { height: `${u}px` } : void 0,
                        children: (0, s.jsx)("img", {
                            ref: i,
                            src: y,
                            alt: t.title,
                            className: o()($.LN, { [$.d5]: L }),
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: o()($.Ep, { [$.Qq]: S }),
                        style: { maxHeight: null != u ? `${u}px` : "auto" },
                        children: (0, s.jsxs)("div", {
                            className: $.E8,
                            children: [
                                (0, s.jsx)(m.D, {
                                    style: { color: t.bannerTextColor ?? "var(--text-strong)" },
                                    className: L ? $.O2 : void 0,
                                    variant: "heading-xl/semibold",
                                    children: t.title,
                                }),
                                (0, s.jsx)(j.E, {
                                    id: A,
                                    style: { color: t.bannerBodyTextColor ?? t.bannerTextColor ?? "var(--text-muted)" },
                                    lineClamp: 2,
                                    variant: L ? "body-md/medium" : "body-sm/medium",
                                    children: L
                                        ? R.intl.format(R.t.SFFP7K, {
                                              helpdeskArticle: eA.A.getArticleURL(eg.MVz.VIRTUAL_CURRENCY_LEARN_MORE),
                                          })
                                        : t.body,
                                }),
                                S &&
                                    (0, s.jsxs)("div", {
                                        className: $.nP,
                                        children: [
                                            (0, s.jsx)(g.$, {
                                                variant: "overlay-primary",
                                                onClick: (e) => {
                                                    (e.stopPropagation(), O(t.ctaText ?? R.intl.string(R.t.jVcuVY)));
                                                },
                                                text: t.ctaText ?? R.intl.string(R.t.jVcuVY),
                                                "aria-label":
                                                    null == t.ctaText && null != t.title
                                                        ? R.intl.formatToPlainString(R.t.frSHlf, {
                                                              destination: t.title,
                                                          })
                                                        : void 0,
                                            }),
                                            I && (0, s.jsx)("img", { src: t.logoURL, alt: "", className: $.bU }),
                                        ],
                                    }),
                            ],
                        }),
                    }),
                ],
            });
        return (0, s.jsx)(e_.N, {
            theme: L ? void 0 : eT.NJ.DARK,
            children: (e) =>
                (0, s.jsx)(eL.L, {
                    innerRef: r,
                    onChange: C,
                    threshold: 0,
                    children: _
                        ? (0, s.jsx)(eS.s, {
                              ref: r,
                              onClick: () => O(null),
                              "aria-label": null != t.title && "" !== t.title ? t.title : R.intl.string(R.t.pWG4ze),
                              "aria-describedby": A,
                              className: o()(e, T),
                              children: D,
                          })
                        : (0, s.jsx)("div", { ref: r, className: o()(e, T), children: D }),
                }),
        });
    },
    tk = (e) => {
        let { handleTransition: t, numVisibleItems: n, tab: l } = e,
            { noCache: r, includeUnpublished: i } = (0, L.A)(),
            [d, m] = a.useState(!1),
            g = (0, p.uM)(),
            E = g?.sessionId ?? "",
            x = (0, f.H)({ location: "collectibles_shop_feed" }),
            { isFetchingPromotion: _ } = (0, v.TI)();
        a.useEffect(() => {
            (0, b.z)({
                sessionId: E,
                checkpoint: b.t.SHOP_MOUNTED,
                tab: l,
                unpublishedCategoriesShown: i,
                cacheDisabled: r,
            });
        }, [l]);
        let {
                isFetchingShopHome: S,
                fetchShopHomeError: I,
                shopBlocks: N,
                refreshShopHome: k,
            } = (0, C.y)(l, { noCache: r, includeUnpublished: i, logPerf: !0 }, { sessionId: E, tab: l }),
            j = a.useCallback(() => {
                k();
            }, [k]);
        return (a.useEffect(() => {
            null != I ||
                S ||
                0 === N.length ||
                (0, b.z)({
                    sessionId: E,
                    checkpoint: b.t.SHOP_RENDERED,
                    tab: l,
                    unpublishedCategoriesShown: i,
                    cacheDisabled: r,
                });
        }, [I, S, N.length, i, r, E, l]),
        null != I)
            ? (0, s.jsx)(y.h, { onRetry: j, errorOrigin: y.A.SHOP_PAGE, errorMessage: I.message })
            : S || 0 === N.length
              ? (0, s.jsxs)("div", {
                    className: o()($.g4, $.Of),
                    children: [
                        (0, s.jsx)(eM.A, { isLoading: S || _, handleTransition: t, tab: l }),
                        (0, s.jsx)(W, { isLoading: S, handleTransition: t, categories: [] }),
                        (0, s.jsx)(ey, {
                            isLoading: S,
                            title: l === ej.G2.ORBS ? R.intl.string(R.t.dFgeuZ) : R.intl.string(R.t.NSv5KV),
                            numVisibleItems: n,
                            tab: l,
                        }),
                    ],
                })
              : (0, s.jsx)(s.Fragment, {
                    children: N.map((e, r) =>
                        (function (e, r, a) {
                            if (null == e) return null;
                            let i = null,
                                g = !1;
                            switch (e.type) {
                                case u.g.HERO:
                                    i = (0, s.jsx)(ta, { heroBlock: e, handleTransition: t, tab: l }, a);
                                    break;
                                case u.g.FEATURED:
                                    i = (0, s.jsx)(
                                        W,
                                        { isLoading: !1, handleTransition: t, featuredBlockRecord: e },
                                        a,
                                    );
                                    break;
                                case u.g.FEED:
                                    let f = e.sortedSkuIds;
                                    i = (0, s.jsx)(
                                        ey,
                                        {
                                            title:
                                                l === ej.G2.ORBS
                                                    ? R.intl.string(R.t.dFgeuZ)
                                                    : R.intl.string(R.t.NSv5KV),
                                            numVisibleItems: n,
                                            sortedSkuIds: f,
                                            buttonContainerClassName: r?.type === u.g.IMMERSIVE_BANNER ? $.w : void 0,
                                            tab: l,
                                            orbsSupportedOnly: l === ej.G2.ORBS,
                                        },
                                        a,
                                    );
                                    break;
                                case u.g.WIDE_BANNER:
                                    if (e.isDismissible) {
                                        let t = e.dismissibleContentVersion ?? 0,
                                            { isDismissed: n } = (0, h.En)(c.M.COLLECTIBLES_SHOP_WIDE_BANNER, t);
                                        if (n) return null;
                                    }
                                    i = (0, s.jsx)(tN, { wideBannerBlock: e, tab: l }, a);
                                    break;
                                case u.g.SHELF:
                                    i = (0, s.jsx)(eQ, { handleTransition: t, shelf: e, tab: l }, a);
                                    break;
                                case u.g.COUNTDOWN_TIMER:
                                    ((i = (0, s.jsx)(M, { countdownTimerBlock: e, isVisible: d }, a)), (g = !0));
                                    break;
                                case u.g.IMMERSIVE_BANNER:
                                    i = (0, s.jsx)(
                                        e$,
                                        { immersiveBannerBlock: e, onVisibilityChange: (e) => m(!e) },
                                        a,
                                    );
                                    break;
                                case u.g.GAME_SERVER_HOSTING_BANNER:
                                    if (
                                        !x ||
                                        (!0 === e.isDismissible &&
                                            (0, h.En)(c.M.COLLECTIBLES_SHOP_GAME_SERVER_HOSTING_BANNER).isDismissed)
                                    )
                                        return null;
                                    return (0, s.jsx)(
                                        A,
                                        {
                                            blockType: e.type,
                                            children: (0, s.jsx)(eP, { gameServerHostingBannerBlock: e, tab: l }),
                                        },
                                        a,
                                    );
                                case u.g.SOCIAL_LAYER_STOREFRONT_PROMOTIONAL_BANNER:
                                    return (0, s.jsx)(
                                        A,
                                        {
                                            blockType: e.type,
                                            children: (0, s.jsx)(ti.A, {
                                                applicationId: e.applicationId,
                                                headerText: e.headerText,
                                                subheaderText: e.subheaderText,
                                                gradientColors: e.gradientColors,
                                                gradientAngle: e.gradientAngle,
                                                skuIds: e.skuIds,
                                                tab: l,
                                                endTime: e.endTime,
                                                ctaType: e.ctaType,
                                                logoUrl: e.logoUrl,
                                                termsUrl: e.termsUrl,
                                                backgroundImageUrl: e.backgroundImageUrl,
                                            }),
                                        },
                                        a,
                                    );
                                default:
                                    return null;
                            }
                            return (0, s.jsx)(
                                A,
                                {
                                    blockType: e.type,
                                    children: (0, s.jsx)("div", {
                                        className: o()($.v1, $.Of, { [$.J1]: 0 === a || g }),
                                        children: i,
                                    }),
                                },
                                a,
                            );
                        })(e, r > 0 ? N[r - 1] : null, r),
                    ),
                });
    },
    tj = function (e) {
        let { handleTransition: t, tab: n, transitionState: l } = e,
            r = a.useRef(null),
            { handleScroll: i } = (0, _.r)(r, n),
            [o, u] = a.useState(!1),
            c = (0, p.uM)(),
            [h, f] = a.useState(12);
        return (
            a.useEffect(() => {
                if (null != r.current) {
                    function e() {
                        if (null == r.current) return;
                        let e = r.current.getDistanceFromBottom();
                        h >= 36 ? u(e < 20) : e <= 200 && f((e) => e + 12);
                    }
                    let t = r.current.getScrollerNode();
                    return (
                        t?.addEventListener("scroll", e),
                        () => {
                            t?.removeEventListener("scroll", e);
                        }
                    );
                }
            }, [r, h, f]),
            (0, s.jsxs)("div", {
                className: $.or,
                children: [
                    (0, s.jsxs)(d.Ch, {
                        className: $.bx,
                        ref: r,
                        onScroll: i,
                        children: [
                            (0, s.jsx)(tk, { handleTransition: t, numVisibleItems: h, tab: n }),
                            h >= 36 &&
                                (0, s.jsxs)(s.Fragment, {
                                    children: [
                                        (0, s.jsxs)("div", {
                                            className: $.R$,
                                            children: [
                                                (0, s.jsx)(m.D, {
                                                    variant: "heading-sm/semibold",
                                                    children: R.intl.string(R.t.Yr70c4),
                                                }),
                                                (0, s.jsx)(g.$, {
                                                    variant: "primary",
                                                    text: R.intl.string(R.t.AfrvRD),
                                                    onClick: () => {
                                                        (t({ sourceButton: "shop all button", shouldAnimate: !0 }),
                                                            E.default.track(eg.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                                                                collectibles_shop_session_id: c?.sessionId,
                                                                page_type: n,
                                                                page_category:
                                                                    n === ej.G2.HOME ? void 0 : c?.pageCategory,
                                                                cta_name: "browse the shop button",
                                                            }));
                                                    },
                                                    fullWidth: !0,
                                                }),
                                            ],
                                        }),
                                        (0, s.jsx)(tL, {}),
                                    ],
                                }),
                        ],
                    }),
                    (0, s.jsx)(t_, { isVisible: o, transitioning: l === ej.Pf.OUT }),
                ],
            })
        );
    };
