n.d(t, { A: () => tw });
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
function v(e) {
    let { blockType: t, children: n } = e,
        l = a.useMemo(() => ({ blockType: t }), [t]);
    return (0, s.jsx)(x.Provider, { value: l, children: n });
}
var A = n(304210),
    C = n(208930),
    y = n(100057),
    b = n(599062),
    L = n(998694),
    _ = n(415926),
    I = n(534798),
    S = n(607399),
    k = n(946015),
    N = n(717421),
    j = n(834730);
n(321073);
var O = n(140735),
    T = n(496431),
    R = n(146587),
    D = n(302326);
function M(e) {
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
var w = n(685879);
let P = a.memo(function (e) {
    let { countdownTimerBlock: t, isVisible: n } = e,
        l = (0, N.z)({
            transform: `translateX(-50%) ${n ? "translateY(-75%)" : "translateY(0%)"}`,
            opacity: +!!n,
            config: { tension: 120, friction: 12 },
        });
    return (0, s.jsxs)(I.animated.div, {
        className: o()([w.lP, S.Fr && w.yJ]),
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
            (0, s.jsxs)(k.s, {
                direction: k.s.Direction.VERTICAL,
                children: [
                    (0, s.jsx)(j.E, {
                        variant: "body-md/medium",
                        className: w.Wx,
                        style: null != t.textColor && "" !== t.textColor ? { color: t.textColor } : void 0,
                        children: t.title,
                    }),
                    null != t.body &&
                        "" !== t.body &&
                        (0, s.jsx)(j.E, {
                            variant: "body-sm/medium",
                            className: w.w9,
                            style: null != t.textColor && "" !== t.textColor ? { color: t.textColor } : void 0,
                            children: t.body,
                        }),
                ],
            }),
            (0, s.jsx)(M, { endDate: t.endTime }),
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
var z =
        (((l = {}).RECOMMENDED = "recommended"),
        (l.POPULAR = "popular"),
        (l.RECENT = "recent"),
        (l.PRICE_LOW_TO_HIGH = "price_low_to_high"),
        (l.RANDOM = "random"),
        l),
    Y = n(855986),
    q = n(691885),
    X = n(775602),
    Q = n(287809),
    Z = n(531685),
    J = n(682301),
    ee = n(334279),
    et = n(503089),
    en = n(511265);
function el(e) {
    let { skuIds: t, productEntries: n, location: l } = e,
        r = (0, et.c)(l),
        s = (0, en.p)();
    return a.useMemo(() => {
        let e = new Set();
        return t.filter((t) => {
            let l = n[t];
            if (l?.state === "error" || (!r && t === ee.j.PREMIUM_TIER_2_1_DAY)) return !1;
            let a = l?.product;
            if (null != a && 0 === s([a]).length) return !1;
            let i = a?.storeListingId;
            if (null != i) {
                if (e.has(i)) return !1;
                e.add(i);
            }
            return !0;
        });
    }, [t, n, r, s]);
}
var er = n(505774),
    es = n(561769),
    ea = n(484469),
    ei = n(621466),
    eo =
        (((r = {}).MOUNTED = "mounted"),
        (r.SORT_OUT = "sort-out"),
        (r.SORT_IN = "sort-in"),
        (r.SHUFFLE_OUT = "shuffle-out"),
        (r.SHUFFLE_IN = "shuffle-in"),
        (r.FINISHED = "finished"),
        r),
    eu = n(401864),
    ec = n(124987),
    ed = n(946716);
let em = {
    [z.RECENT]: { sortType: ec.$.RECENCY, sortDirection: eu.A.DESC },
    [z.PRICE_LOW_TO_HIGH]: { sortType: ec.$.PRICE, sortDirection: eu.A.ASC },
};
n(667532);
var eg = n(153488),
    eh = n(652215),
    ef = n(532603),
    eE = n(866665),
    ep = n(939249),
    ex = n(885574),
    ev = n(975807),
    eA = n(975571),
    eC = n(373599);
let ey = function (e) {
        let { personalizedResults: t, label: n } = e,
            l = n ?? R.intl.string(R.t.NSv5KV);
        return (0, s.jsxs)("div", {
            className: eC.L,
            children: [
                (0, s.jsx)(m.D, { variant: "heading-lg/semibold", children: l }),
                t &&
                    (0, s.jsx)(eE.m, {
                        text: R.intl.string(R.t["3taPdj"]),
                        position: "top",
                        "aria-label": R.intl.string(R.t["3taPdj"]),
                        children: (0, s.jsx)(ep.D, {
                            onClick: () => (0, ev.A)(eA.A.getArticleURL(eh.MVz.DATA_USED_FOR_RECOMMENDED)),
                            className: eC.s,
                            children: (0, s.jsx)(ex.CircleInformationIcon, { size: "sm" }),
                        }),
                    }),
            ],
        });
    },
    eb = [],
    eL = function (e) {
        let {
                isLoading: t,
                title: n,
                sortedSkuIds: l,
                numVisibleItems: r,
                tab: i,
                buttonContainerClassName: u,
                orbsSupportedOnly: c,
            } = e,
            d = (0, Y.bG)([Q.default], () => Q.default.getCurrentUser()),
            m = (0, es.Mk)(i),
            h = (0, ef.yB)("FeedBlock"),
            {
                sortType: f,
                setSortType: x,
                orderedSkuIds: v,
                sortOptions: A,
                shuffleProducts: C,
                showRecommendationOption: y,
            } = (function (e) {
                let { sortedSkuIds: t } = e,
                    n = (0, Y.bG)([eg.A], () => eg.A.hasConsented(eh.YAq.PERSONALIZATION)),
                    l = a.useMemo(() => t?.[z.RECOMMENDED] ?? [], [t]),
                    r = a.useMemo(() => t?.[z.POPULAR] ?? [], [t]),
                    s = l.length > 0 && n,
                    [i, o] = a.useState(s ? z.RECOMMENDED : z.POPULAR),
                    u = a.useCallback(() => {
                        o(z.RANDOM);
                    }, []),
                    c = a.useMemo(() => (i === z.RECOMMENDED ? l : i === z.POPULAR ? r : []), [i, l, r]);
                return {
                    sortType: i,
                    setSortType: o,
                    orderedSkuIds: c,
                    sortOptions: a.useMemo(() => {
                        let e = [
                            { value: z.POPULAR, label: R.intl.string(R.t.Y68e5p) },
                            { value: z.RECENT, label: R.intl.string(R.t["51Bhiz"]) },
                            { value: z.PRICE_LOW_TO_HIGH, label: R.intl.string(R.t.m8RVU2) },
                        ];
                        return (s && e.unshift({ value: z.RECOMMENDED, label: R.intl.string(R.t.zPWgFG) }), e);
                    }, [s]),
                    showRecommendationOption: s,
                    shuffleProducts: u,
                };
            })({ sortedSkuIds: l }),
            b = f === z.RANDOM,
            [L, _] = a.useState(0),
            I = `${f}:${!0 === c}:${L}`,
            [S, k] = a.useState({ key: I, extra: 0 }),
            N = S.key === I ? S.extra : 0;
        S.key !== I && k({ key: I, extra: 0 });
        let {
                skuIds: T,
                isLoading: D,
                hasMore: M,
            } = (function (e) {
                let { sortType: t, orbsSupportedOnly: n, numVisibleItems: l, shuffleNonce: r } = e,
                    s = a.useMemo(
                        () =>
                            (function (e, t) {
                                if (e === z.RANDOM) return { randomize: !0 };
                                if (t && e === z.POPULAR) return { randomize_daily: !0 };
                                let n = em[e];
                                return null == n ? null : { sort_type: n.sortType, sort_direction: n.sortDirection };
                            })(t, !0 === n),
                        [t, n],
                    ),
                    i = t === z.RANDOM,
                    o = l > 0 && null != s && null != s ? `${JSON.stringify(s)}:${!0 === n}` : null,
                    u = null == o ? null : `${o}:${i ? r : ""}:${l}`,
                    [c, d] = a.useState(null);
                if (
                    (a.useEffect(() => {
                        if (null == u || null == s) return;
                        let e = !1;
                        return (
                            (0, ed.$)({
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
            })({ sortType: f, orbsSupportedOnly: c, numVisibleItems: r + N, shuffleNonce: L }),
            w = T ?? (D ? eb : v),
            P = a.useMemo(() => w.slice(0, r + N + (b ? 32 : 8)), [w, r, N, b]),
            B = (0, J.hv)(P, { needsCategory: !1 }),
            G = el({ skuIds: P, productEntries: B, location: "feed_block" }),
            F = a.useMemo(
                () =>
                    !D &&
                    P.every((e) => {
                        let t = B[e]?.state;
                        return "ready" === t || "error" === t;
                    }),
                [D, P, B],
            ),
            V = !b && M && N < 16,
            K = r - G.length;
        if (F && K > 0 && V) {
            let e = Math.min(16, N + K + 8);
            e !== N && k({ key: I, extra: e });
        }
        let W = (0, Y.bG)([X.Ay], () => X.Ay.useReducedMotion),
            ee = (0, Y.bG)([Z.A], () => Z.A.isFocused()),
            et = !W && ee,
            {
                animationPhase: en,
                startAnimation: eu,
                signalDataReady: ec,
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
                                (0, ei.vq)(e, HTMLButtonElement) ||
                                (0, ei.vq)(e, HTMLAnchorElement) ||
                                (0, ei.vq)(e, HTMLInputElement) ||
                                (0, ei.vq)(e, HTMLSelectElement) ||
                                (0, ei.vq)(e, HTMLTextAreaElement)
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
            F && ec();
        }, [F, ec]);
        let eE = (0, p.uM)(),
            ep = eE?.sessionId ?? "",
            { analyticsLocations: ex } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_POPULAR_PICKS),
            ev = a.useRef(null),
            eA = a.useRef(null),
            [eC, eL] = a.useState(!1),
            e_ = a.useCallback(
                (e) => {
                    (eL(!1),
                        eu({ isShuffling: !1, onOutroComplete: () => x(e), returnRef: eA }),
                        E.default.track(eh.HAw.COLLECTIBLES_SHOP_FEED_SORT_CHANGED, {
                            page_session_id: ep,
                            sort_type: e,
                        }));
                },
                [eu, x, ep],
            );
        return null == d
            ? null
            : (0, s.jsx)(U.f5, {
                  value: ex,
                  children: (0, s.jsxs)("div", {
                      className: o()($.lD, $.YB),
                      children: [
                          (0, s.jsxs)("div", {
                              className: $.$6,
                              children: [
                                  (0, s.jsx)(ey, { label: n, personalizedResults: y }),
                                  (0, s.jsxs)("div", {
                                      className: o()($.IE, { [ef.jP]: h }),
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
                                                      ref: eA,
                                                      children: (0, s.jsx)(q.l, {
                                                          label: R.intl.string(R.t.uaX705),
                                                          hideLabel: !0,
                                                          options: A,
                                                          onSelectionChange: e_,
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
                                                  buttonRef: ev,
                                                  onClick: function () {
                                                      (eL(!0),
                                                          eu({
                                                              isShuffling: !0,
                                                              onOutroComplete: () => {
                                                                  (C(), _((e) => e + 1));
                                                              },
                                                              returnRef: ev,
                                                              holdIntroUntilReady: !0,
                                                          }),
                                                          E.default.track(
                                                              eh.HAw.COLLECTIBLES_SHOP_FEED_SHUFFLE_CLICKED,
                                                              { page_session_id: ep },
                                                          ));
                                                  },
                                                  disabled: en !== eo.MOUNTED && en !== eo.FINISHED,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, s.jsx)(O.A, {
                                      "aria-live": "polite",
                                      role: "status",
                                      children: eC && en === eo.FINISHED ? R.intl.string(R.t["3Pml0e"]) : "",
                                  }),
                              ],
                          }),
                          (0, s.jsx)("div", {
                              className: $.hm,
                              children: t
                                  ? (0, s.jsx)(s.Fragment, {
                                        children: [...Array(12)].map((e, t) => (0, s.jsx)(ea.A, {}, t + 1)),
                                    })
                                  : et && en === eo.SHUFFLE_OUT
                                    ? [...Array(r)].map((e, t) =>
                                          (0, s.jsx)(
                                              "div",
                                              { className: $.Z2, children: (0, s.jsx)(ea.A, {}) },
                                              `shuffle-placeholder-${t}`,
                                          ),
                                      )
                                    : D && null == T
                                      ? (0, s.jsx)(s.Fragment, {
                                            children: [...Array(12)].map((e, t) => (0, s.jsx)(ea.A, {}, t + 1)),
                                        })
                                      : G.slice(0, r).map((e, t) => {
                                            let n;
                                            return (
                                                et &&
                                                    (en === eo.SORT_OUT
                                                        ? (n = $.tz)
                                                        : en === eo.SHUFFLE_IN
                                                          ? (n = $.aS)
                                                          : en === eo.SORT_IN && (n = $.F7)),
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
                                                            children: (0, s.jsx)(er.A, {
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
var e_ = n(831259),
    eI = n(821609),
    eS = n(890856),
    ek = n(408278),
    eN = n(789645),
    ej = n(976860),
    eO = n(758836),
    eT = n(49999),
    eR = n(818348),
    eD = n(428012),
    eM = n(196064);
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
                E.default.track(eh.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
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
        v = a.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    x("go_to_game_server_hosting"),
                    (0, ej.pX)(eh.BVt.COLLECTIBLES_SHOP_WITH_TAB(eO.G2.GAME_SERVERS)));
            },
            [x],
        ),
        A = a.useCallback(
            (e) => {
                (e?.stopPropagation(),
                    x("dismiss"),
                    f(!0),
                    !0 === t.isDismissible &&
                        (0, h.d6)(c.M.COLLECTIBLES_SHOP_GAME_SERVER_HOSTING_BANNER, {
                            dismissAction: eT.i.USER_DISMISS,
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
                                  E.default.track(eh.HAw.COLLECTIBLES_TILE_IMPRESSION, {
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
        : (0, s.jsx)(eI.N, {
              theme: eR.NJ.DARK,
              children: (e) =>
                  (0, s.jsx)(e_.L, {
                      innerRef: r,
                      onChange: C,
                      threshold: 0,
                      children: (0, s.jsx)("div", {
                          ref: r,
                          className: o()(eM.YB, e),
                          children: (0, s.jsxs)(eS.s, {
                              className: eM.kL,
                              onClick: v,
                              "aria-label": R.intl.string(eD.default["34GMP9"]),
                              children: [
                                  (0, s.jsx)("img", {
                                      className: eM.Qw,
                                      src: "https://cdn.discordapp.com/media/v1/game-server-hosting/662112ac36b41888e634e936922e026acfe45e45ff89ac18337a86639ec30350",
                                      alt: "",
                                      "aria-hidden": !0,
                                  }),
                                  (0, s.jsx)("div", { className: eM.f5, "aria-hidden": !0 }),
                                  !0 === t.isDismissible &&
                                      (0, s.jsx)("div", {
                                          className: eM.b,
                                          children: (0, s.jsx)(ek.K, {
                                              size: "sm",
                                              variant: "overlay-secondary",
                                              icon: eN.XSmallIcon,
                                              onClick: A,
                                              "aria-label": R.intl.string(R.t.WAI6xu),
                                          }),
                                      }),
                                  (0, s.jsx)("div", {
                                      className: eM.jE,
                                      children: (0, s.jsxs)("div", {
                                          className: eM.rF,
                                          children: [
                                              (0, s.jsxs)("div", {
                                                  className: eM.Z,
                                                  children: [
                                                      (0, s.jsx)(m.D, {
                                                          className: eM.R_,
                                                          variant: "heading-xl/semibold",
                                                          color: "text-strong",
                                                          children: R.intl.string(eD.default["34GMP9"]),
                                                      }),
                                                      (0, s.jsx)(j.E, {
                                                          className: eM.h_,
                                                          variant: "body-md/medium",
                                                          color: "none",
                                                          lineClamp: 2,
                                                          children: R.intl.string(eD.default.xMpGuO),
                                                      }),
                                                  ],
                                              }),
                                              (0, s.jsx)(g.$, {
                                                  variant: "overlay-primary",
                                                  text: R.intl.string(R.t.jVcuVY),
                                                  onClick: v,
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
var eB = n(251571),
    eH = n(172218),
    eU = n(28863),
    eG = n(212407),
    eF = n(815280),
    e$ = n(9530);
let eV = function (e) {
    let { immersiveBannerBlock: t, onVisibilityChange: n } = e,
        l = (0, eH.K)(
            (e) => {
                n?.(e);
            },
            0.33,
            null != n,
        ),
        { bannerUrl: r, bannerAnimatedUrl: a } = (0, eG.qY)(t),
        i = null != t.textColor ? { color: t.textColor } : void 0,
        o = null != t.body && "" !== t.body,
        u = null != t.helpCenterUrl && "" !== t.helpCenterUrl;
    return (0, s.jsxs)("div", {
        ref: l,
        className: e$.BX,
        children: [
            (0, s.jsx)("div", {
                className: e$.vK,
                children: null != r && (0, s.jsx)(eF.A, { bannerStatic: r, bannerAnimated: a }),
            }),
            (0, s.jsx)("div", {
                className: e$.HQ,
                children: (0, s.jsxs)("div", {
                    className: e$.Yn,
                    children: [
                        null != t.endTime ? (0, s.jsx)(M, { endDate: t.endTime, size: "lg" }) : null,
                        (0, s.jsx)(m.D, {
                            variant: "heading-xxl/semibold",
                            className: e$.DD,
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
                                          (0, s.jsx)(eU.Anchor, {
                                              href: t.helpCenterUrl,
                                              className: e$.CU,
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
var eK = n(151869),
    eW = n(590180),
    ez = n(868514),
    eY = n(206077),
    eq = n(554661);
function eX(e) {
    return e;
}
function eQ() {
    return (0, s.jsx)(ea.A, {});
}
let eZ = [];
function eJ(e) {
    let { shelf: t } = e,
        n = (0, Y.bG)([eW.A], () => eW.A.getCategory(t.categorySkuId)),
        l = (0, ez.A)(),
        r = a.useMemo(() => l(t.rankedSkuIds), [t.rankedSkuIds, l]),
        i = (0, eY.X)(r),
        o = a.useMemo(() => i.filter((e) => null != eW.A.getCategoryForProduct(e.skuId)).map((e) => e.skuId), [i]);
    return 0 === o.length ? null : (0, s.jsx)(e1, { ...e, skuIds: o, buttonCategory: n });
}
function e0(e) {
    let t = e.shelf.rankedSkuIds,
        n = (0, J.hv)(t, { needsCategory: !1 }),
        l = el({ skuIds: t, productEntries: n, location: "shelf_block" }),
        r = l.every((e) => n[e]?.state === "ready"),
        i = a.useMemo(() => (r ? l.flatMap((e) => n[e]?.product ?? []) : eZ), [r, l, n]),
        o = (0, eY.X)(i),
        u = a.useMemo(() => o.map((e) => e.skuId), [o]);
    return r && 0 === u.length ? null : (0, s.jsx)(e1, { ...e, skuIds: r ? u : t, isLoading: !r });
}
function e1(e) {
    let { shelf: t, handleTransition: n, tab: l, skuIds: r, isLoading: i = !1, buttonCategory: u } = e,
        c = (0, es.Mk)(l),
        { analyticsLocations: d } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_SHELF),
        h = a.useCallback(() => {
            n({
                sourceButton: "shelf block see all",
                categorySkuId: t.categorySkuId ?? void 0,
                isInternalShopDeeplink: !0,
                isOrbsExclusive: u?.isOrbsExclusive === !0 && l !== eO.G2.ORBS,
            });
        }, [t.categorySkuId, u, n, l]),
        f = a.useCallback(
            (e, n, l) =>
                (0, s.jsx)(e2, { skuId: e, index: l, shelfName: t.name, prioritizedCurrency: c, listItemProps: n }, e),
            [t.name, c],
        ),
        E = t.buttonText ?? R.intl.formatToPlainString(R.t.bc9RBE, { category_name: t.name }),
        p = t.showButton,
        x = t.desktopBackgroundImage,
        v = null != x;
    return (0, s.jsx)(U.f5, {
        value: d,
        children: (0, s.jsxs)("div", {
            className: o()(eq.mu, $.YB, v ? eq.VA : eq.Ti),
            children: [
                v && (0, s.jsx)("img", { className: eq.iL, src: x, alt: "", "aria-hidden": !0 }),
                (0, s.jsxs)("div", {
                    className: eq.Qs,
                    children: [
                        (0, s.jsxs)("div", {
                            className: eq.wx,
                            children: [
                                (0, s.jsx)(m.D, {
                                    variant: "heading-lg/semibold",
                                    style: v ? { color: t.titleColor ?? "#ffffff" } : void 0,
                                    children: t.name,
                                }),
                                p &&
                                    (0, s.jsx)(g.$, {
                                        variant: v ? "overlay-primary" : "secondary",
                                        text: E,
                                        onClick: h,
                                    }),
                            ],
                        }),
                        (0, s.jsx)(eK.A, {
                            gap: "xl",
                            edgeFade: v ? "sm" : void 0,
                            items: r,
                            getItemKey: eX,
                            maintainFocusOnReorder: !i,
                            renderItem: i ? eQ : f,
                        }),
                    ],
                }),
            ],
        }),
    });
}
function e2(e) {
    let { skuId: t, index: n, shelfName: l, prioritizedCurrency: r, listItemProps: a } = e;
    return (0, s.jsx)(p.R9, {
        newValue: { tilePosition: n, pageSection: l, categoryPosition: 2 },
        children: (0, s.jsx)(er.A, { skuId: t, prioritizedCurrency: r, listItemProps: a }),
    });
}
let e5 = function (e) {
    return null == (0, Y.bG)([Q.default], () => Q.default.getCurrentUser())
        ? null
        : null != e.shelf.categorySkuId
          ? (0, s.jsx)(eJ, { ...e })
          : (0, s.jsx)(e0, { ...e });
};
var e8 = n(918467),
    e3 = n(604913),
    e6 = n(223311),
    e9 = n(65238),
    e4 = n(643306),
    e7 = n(39196),
    te = n(808598),
    tt = n(686471),
    tn = n(331322),
    tl = n(773669),
    tr = n(258369),
    ts = n(93955),
    ta = n(251256),
    ti = n(60140),
    to = n(602051),
    tu = n(268270);
function tc(e) {
    let { promotion: t, heroBlockRecord: n, heroLogo: l, logoDisplayConfig: r, collectionId: a, isLoading: i } = e;
    return i
        ? (0, s.jsx)("div", { className: tu.Hw })
        : (0, s.jsxs)("div", {
              className: tu.Hw,
              children: [
                  (0, s.jsxs)("div", {
                      className: tu.Wq,
                      children: [
                          null != l &&
                              (0, s.jsx)("img", {
                                  className: tu.rm,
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
                              (0, s.jsx)(tn.B, {
                                  onClick: (e) => (0, tr.h)(e, t, to.S.HOME),
                                  children: (0, s.jsx)(j.E, {
                                      variant: "body-sm/normal",
                                      className: o()(tu.Tm, tu.vd),
                                      style: { color: null != n.bannerTextColor ? n.bannerTextColor : void 0 },
                                      children: n.summary,
                                  }),
                              }),
                      ],
                  }),
                  (0, s.jsx)(ts.A, { collectionId: a, variant: "condensed", surface: to.S.HOME }),
              ],
          });
}
let td = function (e) {
        let { promotion: t, heroBlock: n, isLoading: l, handleTransition: r, tab: i } = e,
            u = (0, Y.bG)([Q.default], () => Q.default.getCurrentUser()),
            c = (0, Y.bG)([tl.default], () => tl.default.locale),
            d = (0, p.uM)(),
            { analyticsLocations: m } = (0, U.Ay)(H.A.COLLECTIBLES_SHOP_HERO),
            g = a.useMemo(() => (0, e7.HF)(t, n), [t, n]),
            h = a.useMemo(() => (0, e7.O8)(t, n, i, c), [t, n, i, c]),
            {
                bannerDisplayConfig: f,
                logoDisplayConfig: x,
                heroLogo: v,
                heroBannerStatic: A,
                heroBannerAnimated: C,
            } = (0, eG.Kk)(h),
            y = f?.responsive ?? !1,
            b = f?.backgroundStyle;
        function L() {
            (r?.({
                sourceButton: "shop latest category hero",
                categorySkuId: h.categorySkuId,
                isInternalShopDeeplink: !0,
            }),
                E.default.track(eh.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: d?.sessionId,
                    sku_id: h.categorySkuId,
                    page_type: i,
                    page_section: d?.pageSection,
                    page_category: d?.pageCategory,
                    cta_name: "shop latest category hero button",
                }),
                (0, tr.l)(t, to.S.HOME, to.Z.VIEW_ALL_ITEMS_CLICKED));
        }
        return null == u || null == g
            ? null
            : (0, s.jsx)(U.f5, {
                  value: m,
                  children: (0, s.jsxs)("div", {
                      className: tu.os,
                      children: [
                          (0, s.jsx)("div", {
                              className: o()(tu.vK, { [tu.no]: y }),
                              style: null != b ? { background: b } : void 0,
                              children: null != A && (0, s.jsx)(eF.A, { bannerStatic: A, isResponsive: y }),
                          }),
                          (0, s.jsxs)("div", {
                              className: tu.xX,
                              children: [
                                  (0, s.jsx)("div", {
                                      className: tu.zl,
                                      style: null != b ? { background: b } : void 0,
                                      children:
                                          null != A &&
                                          (0, s.jsx)(eF.A, { bannerStatic: A, bannerAnimated: C, isResponsive: y }),
                                  }),
                                  (0, s.jsxs)("div", {
                                      className: tu.mz,
                                      children: [
                                          (0, s.jsx)(eI.N, {
                                              theme: eh.NJ8.DARK,
                                              children: (e) =>
                                                  (0, s.jsxs)("div", {
                                                      className: e,
                                                      children: [
                                                          (0, s.jsx)("div", {
                                                              className: tu.bC,
                                                              children: (0, s.jsx)(tc, {
                                                                  promotion: t,
                                                                  heroBlockRecord: h,
                                                                  heroLogo: v,
                                                                  logoDisplayConfig: x,
                                                                  collectionId: n.categorySkuId,
                                                                  isLoading: l,
                                                              }),
                                                          }),
                                                          (0, s.jsx)(ta.A, {
                                                              title: R.intl.string(R.t.Pla5Vk),
                                                              buttonText: R.intl.string(R.t.xYKa1T),
                                                              onButtonClick: L,
                                                              className: tu.ti,
                                                          }),
                                                      ],
                                                  }),
                                          }),
                                          (0, s.jsx)(ti.A, {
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
    tm = (e) => {
        let { heroBlock: t, handleTransition: n, tab: l } = e,
            r = (0, e6.A)(eh.FYj),
            a = (0, Y.bG)([e8.A], () => {
                let e = e8.A.getFetchState(eh.FYj);
                return null == e || "loading" === e;
            }),
            { collectionPromotion: i, handlePromotionEnd: o } = (0, e4.A)(l === eO.G2.HOME ? t.categorySkuId : void 0),
            u = (function (e, t, n) {
                return null != t
                    ? {
                          type:
                              t.type === e3.hE.COLLECTION_SEQUENCED_OFFER
                                  ? "COLLECTION_SEQUENCED_OFFER"
                                  : "COLLECTION_SALE",
                          collectionPromotion: t,
                      }
                    : null != e &&
                        null != (0, e9.XF)(e) &&
                        null != e.rewardStatus &&
                        (0, e7.HF)(e, n)?.subtype === e3.h5.TAKEOVER &&
                        (null == e.endsAt || null != (0, te.X)(e.endsAt))
                      ? { type: "COLLECT_AND_CLAIM_TAKEOVER", promotion: e }
                      : null;
            })(r, i, t);
        switch (u?.type) {
            case "COLLECTION_SALE":
            case "COLLECTION_SEQUENCED_OFFER":
                return (0, s.jsx)(tt.A, {
                    heroBlock: t,
                    collectionPromotion: u.collectionPromotion,
                    handleTransition: n,
                    tab: l,
                    onPromotionEnd: o,
                });
            case "COLLECT_AND_CLAIM_TAKEOVER":
                return (0, s.jsx)(td, {
                    promotion: u.promotion,
                    isLoading: !1,
                    handleTransition: n,
                    heroBlock: t,
                    tab: l,
                });
            default:
                return (0, s.jsx)(eB.A, { isLoading: a && null == r, handleTransition: n, heroBlock: t, tab: l });
        }
    };
var tg = n(700444),
    th = n(695751),
    tf = n.n(th),
    tE = n(575593),
    tp = n(531142),
    tx = n(559106),
    tv = n(765671),
    tA = n(713517),
    tC = n(161918),
    ty = n(597783),
    tb = n(536572),
    tL = n(929283),
    t_ = n(171934);
let tI = { standalonePreview: !0 },
    tS = [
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
function tk(e) {
    let t,
        n,
        { config: l, baseLeft: r, peaking: i, transitioning: o, product: u, item: c } = e,
        d = (0, Y.bG)([Q.default], () => Q.default.getCurrentUser()),
        m = a.useRef(null),
        { isHoveringOrFocusing: g } = (0, tA.A)(m);
    !(function (e, t) {
        let n = (0, tC.Mk)()?.tab,
            { handleCardVisibilityChange: l } = (0, ty.Z)(e, n, "jumble product");
        a.useEffect(() => {
            l(t);
        }, [t, l]);
    })(u.skuId, i);
    let h = (0, tC.Mk)()?.tab,
        f = (0, p.uM)(),
        x = a.useCallback(() => {
            E.default.track(eh.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                collectibles_shop_session_id: f?.sessionId,
                sku_id: u.skuId,
                page_type: h,
                page_section: f?.pageSection,
                page_category: f?.pageCategory,
                tile_type: "JUMBLE_PRODUCT",
                tile_position: String(f?.tilePosition),
            });
        }, [u.skuId, h, f]),
        v = (0, es.ql)(u, H.A.COLLECTIBLES_SHOP_TRANSITION_JUMBLE_ITEM, x);
    return (0, s.jsx)("div", {
        ref: m,
        className: t_.LY,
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
        children: (0, s.jsx)(ep.D, {
            onClick: v,
            "aria-label": (0, tb.s7)(u),
            className: t_.vk,
            children: (0, s.jsx)(tL.i, { item: c, className: t_.my, user: d, isHighlighted: g }),
        }),
    });
}
function tN(e) {
    let { peaking: t, transitioning: n } = e,
        { ref: l, width: r } = (0, tv.Ay)(),
        [i] = a.useState(() =>
            tf()(tS).map((e) => ({
                skuId: e,
                verticalOffset: -12 + 36 * Math.random(),
                rotation: -24 + 48 * Math.random(),
                horizontalJitter: -(20 * Math.random()),
                transitionOffsetLeft: -20 - 35 * Math.random(),
                transitionDelay: `${Math.random() / 3}s`,
                transitionDuration: `${800 - 200 * Math.random()}ms`,
            })),
        ),
        u = (0, J.hv)(tS, { needsCategory: !1, flattenVariants: !0 }),
        c = a.useMemo(() => {
            let e = i.filter((e) => {
                let t = u[e.skuId]?.product;
                return t?.items[0] != null && t.type === tE.R.AVATAR_DECORATION;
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
        className: o()(t_.rA, { [t_.Kb]: t }),
        children: (0, s.jsx)(es.v3.Provider, {
            value: tI,
            children: (0, s.jsx)(tp.g.Provider, {
                value: !0 === n || !0 !== t,
                children: d.map((e, l) => {
                    let r,
                        { config: a, baseLeft: i } = e,
                        o = u[a.skuId]?.product ?? eW.A.getProduct(a.skuId),
                        c = null != (r = o?.items[0]) && o?.type === tE.R.AVATAR_DECORATION ? r : null;
                    if (null == o || null == c) return null;
                    let d = a.skuId + l;
                    return (0, s.jsx)(
                        p.R9,
                        {
                            newValue: { pageSection: "transition_jumble", tilePosition: l },
                            children: (0, s.jsx)(tk, {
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
function tj() {
    return (0, s.jsx)("div", { className: o()(t_.I2, t_.F$) });
}
function tO(e) {
    let { isVisible: t, transitioning: n } = e,
        l = a.useRef(null);
    return (0, s.jsx)(tx.xp, {
        containerRef: l,
        children: (0, s.jsx)("div", {
            className: o()(t_.I2, t_.MU),
            ref: l,
            children: (0, s.jsx)(tN, { peaking: t, transitioning: n }),
        }),
    });
}
var tT = n(815021),
    tR = n(44724);
let tD = function (e) {
        let { wideBannerBlock: t, tab: n } = e,
            l = eW.A.getCategoryByStoreListingId(t.categoryStoreListingId),
            r = a.useRef(null),
            i = a.useRef(null),
            [u, d] = a.useState(),
            [f, x] = a.useState(!1),
            v = a.useId();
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
        let A = l?.skuId ?? "",
            { handleCardVisibilityChange: C } = (0, ty.Z)(A, "home", "marketing wide banner"),
            y = (0, p.uM)(),
            { bannerURL: b } = (0, eG.w$)(t),
            L = n === eO.G2.ORBS,
            _ = null != t.ctaRoute && "" !== t.ctaRoute,
            I = !0 !== t.disableCta && ((null != t.ctaText && "" !== t.ctaText) || _),
            S = null != t.logoURL && "" !== t.logoURL,
            k = a.useCallback(() => {
                if ((x(!0), t.isDismissible)) {
                    let e = t.dismissibleContentVersion ?? 0;
                    (0, h.$l)(c.M.COLLECTIBLES_SHOP_WIDE_BANNER, e, { dismissAction: eT.i.USER_DISMISS });
                }
            }, [t.isDismissible, t.dismissibleContentVersion]),
            N = a.useCallback(
                (e) => {
                    E.default.track(eh.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                        collectibles_shop_session_id: y?.sessionId,
                        sku_id: A,
                        page_type: n,
                        page_section: y?.pageSection,
                        page_category: y?.pageCategory,
                        tile_type: "WIDE_BANNER",
                        tile_position: String(y?.tilePosition),
                        cta_name: e,
                    });
                },
                [y, A, n],
            ),
            O = a.useCallback(
                function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
                    if ((N(e), null != t.ctaRoute && "" !== t.ctaRoute)) {
                        let e = t.ctaRoute;
                        if (e.includes("game-shop")) {
                            let t = e.match(/\/channels\/([0-9]+)\/game-shop\/([0-9]+)/);
                            if (null != t) {
                                let e = t[1],
                                    n = parseInt(t[2], 10);
                                (0, tR.default)({ guildId: e, pageIndex: n });
                            }
                        } else (0, ej.pX)(e);
                    }
                },
                [t.ctaRoute, N],
            );
        if (null == b || f) return null;
        let T = o()($.nM, $.Tq, $.TS, $.YB, { [$._1]: L, [$.vb]: _ }),
            D = (0, s.jsxs)(s.Fragment, {
                children: [
                    t.isDismissible &&
                        (0, s.jsx)("div", {
                            className: $.Mh,
                            children: (0, s.jsx)(tT.J, {
                                size: "sm",
                                onClick: (e) => {
                                    (e.stopPropagation(), k());
                                },
                                "aria-label": R.intl.string(R.t.WAI6xu),
                            }),
                        }),
                    (0, s.jsx)("div", {
                        className: o()($.zK, { [$._1]: L }),
                        style: null != u ? { height: `${u}px` } : void 0,
                        children: (0, s.jsx)("img", {
                            ref: i,
                            src: b,
                            alt: t.title,
                            className: o()($.LN, { [$.d5]: L }),
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: o()($.Ep, { [$.Qq]: I }),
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
                                    id: v,
                                    style: { color: t.bannerBodyTextColor ?? t.bannerTextColor ?? "var(--text-muted)" },
                                    lineClamp: 2,
                                    variant: L ? "body-md/medium" : "body-sm/medium",
                                    children:
                                        L && !_
                                            ? R.intl.format(R.t.SFFP7K, {
                                                  helpdeskArticle: eA.A.getArticleURL(
                                                      eh.MVz.VIRTUAL_CURRENCY_LEARN_MORE,
                                                  ),
                                              })
                                            : t.body,
                                }),
                                I &&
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
                                            S && (0, s.jsx)("img", { src: t.logoURL, alt: "", className: $.bU }),
                                        ],
                                    }),
                            ],
                        }),
                    }),
                ],
            });
        return (0, s.jsx)(eI.N, {
            theme: L ? void 0 : eR.NJ.DARK,
            children: (e) =>
                (0, s.jsx)(e_.L, {
                    innerRef: r,
                    onChange: C,
                    threshold: 0,
                    children: _
                        ? (0, s.jsx)(eS.s, {
                              ref: r,
                              onClick: () => O(null),
                              "aria-label": null != t.title && "" !== t.title ? t.title : R.intl.string(R.t.pWG4ze),
                              "aria-describedby": v,
                              className: o()(e, T),
                              children: D,
                          })
                        : (0, s.jsx)("div", { ref: r, className: o()(e, T), children: D }),
                }),
        });
    },
    tM = (e) => {
        let { handleTransition: t, numVisibleItems: n, tab: l } = e,
            { noCache: r, includeUnpublished: i } = (0, L.A)(),
            [d, m] = a.useState(!1),
            g = (0, p.uM)(),
            E = g?.sessionId ?? "",
            x = (0, f.H)({ location: "collectibles_shop_feed" }),
            { isFetchingPromotion: _ } = (0, A.TI)();
        a.useEffect(() => {
            (0, y.z)({
                sessionId: E,
                checkpoint: y.t.SHOP_MOUNTED,
                tab: l,
                unpublishedCategoriesShown: i,
                cacheDisabled: r,
            });
        }, [l]);
        let {
                isFetchingShopHome: I,
                fetchShopHomeError: S,
                shopBlocks: k,
                refreshShopHome: N,
            } = (0, C.y)(l, { noCache: r, includeUnpublished: i, logPerf: !0 }, { sessionId: E, tab: l }),
            j = a.useCallback(() => {
                N();
            }, [N]);
        return (a.useEffect(() => {
            null != S ||
                I ||
                0 === k.length ||
                (0, y.z)({
                    sessionId: E,
                    checkpoint: y.t.SHOP_RENDERED,
                    tab: l,
                    unpublishedCategoriesShown: i,
                    cacheDisabled: r,
                });
        }, [S, I, k.length, i, r, E, l]),
        null != S)
            ? (0, s.jsx)(b.h, { onRetry: j, errorOrigin: b.A.SHOP_PAGE, errorMessage: S.message })
            : I || 0 === k.length
              ? (0, s.jsxs)("div", {
                    className: o()($.g4, $.Of),
                    children: [
                        (0, s.jsx)(eB.A, { isLoading: I || _, handleTransition: t, tab: l }),
                        (0, s.jsx)(W, { isLoading: I, handleTransition: t, categories: [] }),
                        (0, s.jsx)(eL, {
                            isLoading: I,
                            title: l === eO.G2.ORBS ? R.intl.string(R.t.dFgeuZ) : R.intl.string(R.t.NSv5KV),
                            numVisibleItems: n,
                            tab: l,
                        }),
                    ],
                })
              : (0, s.jsx)(s.Fragment, {
                    children: k.map((e, r) =>
                        (function (e, r, a) {
                            if (null == e) return null;
                            let i = null,
                                g = !1;
                            switch (e.type) {
                                case u.g.HERO:
                                    i = (0, s.jsx)(tm, { heroBlock: e, handleTransition: t, tab: l }, a);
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
                                        eL,
                                        {
                                            title:
                                                l === eO.G2.ORBS
                                                    ? R.intl.string(R.t.dFgeuZ)
                                                    : R.intl.string(R.t.NSv5KV),
                                            numVisibleItems: n,
                                            sortedSkuIds: f,
                                            buttonContainerClassName: r?.type === u.g.IMMERSIVE_BANNER ? $.w : void 0,
                                            tab: l,
                                            orbsSupportedOnly: l === eO.G2.ORBS,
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
                                    i = (0, s.jsx)(tD, { wideBannerBlock: e, tab: l }, a);
                                    break;
                                case u.g.SHELF:
                                    i = (0, s.jsx)(e5, { handleTransition: t, shelf: e, tab: l }, a);
                                    break;
                                case u.g.COUNTDOWN_TIMER:
                                    ((i = (0, s.jsx)(P, { countdownTimerBlock: e, isVisible: d }, a)), (g = !0));
                                    break;
                                case u.g.IMMERSIVE_BANNER:
                                    i = (0, s.jsx)(
                                        eV,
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
                                        v,
                                        {
                                            blockType: e.type,
                                            children: (0, s.jsx)(eP, { gameServerHostingBannerBlock: e, tab: l }),
                                        },
                                        a,
                                    );
                                case u.g.SOCIAL_LAYER_STOREFRONT_PROMOTIONAL_BANNER:
                                    return (0, s.jsx)(
                                        v,
                                        {
                                            blockType: e.type,
                                            children: (0, s.jsx)(tg.A, {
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
                                v,
                                {
                                    blockType: e.type,
                                    children: (0, s.jsx)("div", {
                                        className: o()($.v1, $.Of, { [$.J1]: 0 === a || g }),
                                        children: i,
                                    }),
                                },
                                a,
                            );
                        })(e, r > 0 ? k[r - 1] : null, r),
                    ),
                });
    },
    tw = function (e) {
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
                            (0, s.jsx)(tM, { handleTransition: t, numVisibleItems: h, tab: n }),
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
                                                            E.default.track(eh.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                                                                collectibles_shop_session_id: c?.sessionId,
                                                                page_type: n,
                                                                page_category:
                                                                    n === eO.G2.HOME ? void 0 : c?.pageCategory,
                                                                cta_name: "browse the shop button",
                                                            }));
                                                    },
                                                    fullWidth: !0,
                                                }),
                                            ],
                                        }),
                                        (0, s.jsx)(tj, {}),
                                    ],
                                }),
                        ],
                    }),
                    (0, s.jsx)(tO, { isVisible: o, transitioning: l === eO.Pf.OUT }),
                ],
            })
        );
    };
