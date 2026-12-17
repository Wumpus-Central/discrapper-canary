n.d(l, { yf: () => eA, s6: () => eN, Ay: () => eE });
var t,
    r = n(477900),
    i = n(582128),
    a = n(310784),
    s = n.n(a),
    o = n(503698),
    c = n.n(o),
    u = n(855986),
    d = n(831259),
    m = n(834730),
    p = n(318254),
    x = n(939249),
    b = n(638495),
    _ = n(366010),
    f = n(43990),
    h = n(890856),
    g = n(638916),
    C = n(821609),
    y = n(825484),
    j = n(866665),
    v = n(442433),
    N = n(775602),
    I = n(793574),
    A = n(688810),
    k = n(429913),
    E = n(713517),
    P = n(427209),
    T = n(977445),
    R = n(288106),
    S = n(993046),
    M = n(413599),
    D = n(253932),
    O = n(67480),
    H = n(129230),
    L = n(205177),
    w = n(969724),
    B = n(871123),
    F = n(733391),
    W = n(439303),
    U = n(353281),
    G = n(832163),
    $ = n(69236),
    z = n(654107),
    K = n(2157),
    Y = n(898523),
    J = n(345938),
    Q = n(510022),
    V = n(306984),
    Z = n(381999),
    q = n(971146),
    X = n(366523),
    ee = n(300182),
    el = n(536637),
    en = n.n(el),
    et = n(658675),
    er = n(805251),
    ei = n(278416),
    ea = n(263911),
    es = n(652215),
    eo = n(804280),
    ec = n(146587),
    eu = n(434078);
function ed(e) {
    let {
            sku: l,
            discountPrice: n,
            isEmbedded: t,
            isUnavailable: a,
            isSelectionActive: s,
            selected: o,
            disabled: c,
        } = e,
        u = i.useMemo(() => {
            let e = l.tenantMetadata?.socialLayer?.expiresAt;
            if (null == e) return null;
            let n = en()(),
                t = Math.max(en()(e).diff(n, "days"), 1);
            return t <= 3 ? ec.intl.formatToPlainString(ec.t.PWw4Vp, { days: t }) : null;
        }, [l.tenantMetadata?.socialLayer?.expiresAt]);
    if (s) return (0, r.jsx)("div", { className: eu.HI, children: (0, r.jsx)(et.P, { checked: o, disabled: c }) });
    if (a) return null;
    let d =
            !t &&
            n?.discountPercent != null &&
            n.discountPercent > 0 &&
            n.discountPercent < 100 &&
            null != n.normalPrice &&
            null != n.discountedPrice &&
            n.normalPrice.currency === n.discountedPrice.currency &&
            n.discountedPrice.amount < n.normalPrice.amount
                ? n.discountPercent
                : null,
        m = null;
    return (
        l.exclusive
            ? (m = (0, r.jsx)(ea.I, {}))
            : null != d
              ? (m = (0, r.jsx)(C.N, {
                    theme: es.NJ8.DARK,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            className: e,
                            children: (0, r.jsx)(er.E, {
                                variant: "inverted",
                                icon: ei.TagIcon,
                                type: { text: ec.intl.formatToPlainString(eo.default["4C4nNA"], { percentage: d }) },
                            }),
                        }),
                }))
              : null != u && (m = (0, r.jsx)(er.E, { type: { text: u }, variant: "inverted" })),
        null != m ? (0, r.jsx)("div", { className: eu.fC, children: m }) : null
    );
}
function em() {
    let [e] = i.useState(() => Math.floor(1600 * Math.random()) / 1e3);
    return (0, r.jsx)("div", { className: c()(eu.Vl, eu.Yf), style: { animationDelay: `${e}s` } });
}
function ep() {
    let [e] = i.useState(() => Math.floor(60 * Math.random()) + 20);
    return (0, r.jsx)("div", { className: eu.RC, style: { width: `${e}%` } });
}
var ex = n(533772),
    eb = n(821707),
    e_ = n(743693),
    ef = n(249434),
    eh = n(731738),
    eg = n(913379),
    eC = n(995393);
let ey = [
        [0, 50],
        [0, 50],
        [0, 40],
    ],
    ej = s()("#000000").darken(1.5).alpha(0.9).hex(),
    ev = s()("#000000").alpha(0).hex();
var eN =
    (((t = {})[(t.SMALL = 0)] = "SMALL"),
    (t[(t.MEDIUM = 1)] = "MEDIUM"),
    (t[(t.EMBEDDED = 2)] = "EMBEDDED"),
    (t[(t.FULL_WIDTH = 3)] = "FULL_WIDTH"),
    t);
let eI = { currency: null, price: null, regularPrice: null, orbsAmount: null };
function eA() {
    return (0, r.jsx)("div", {
        "aria-hidden": !0,
        className: c()(eu.Nr, eu.ax, eu.Yf),
        children: (0, r.jsxs)("div", { className: eu.zH, children: [(0, r.jsx)(ep, {}), (0, r.jsx)(ep, {})] }),
    });
}
function ek(e) {
    let {
            guildId: l,
            sku: n,
            isCardHovered: t,
            trackCardClick: a,
            variant: s,
            analyticsLocations: o,
            analyticsContext: u,
            tabIndex: d,
        } = e,
        m = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != n &&
                        (a(eC.bB.FORWARD_BUTTON),
                        (0, J.d)({
                            sku: n,
                            guildId: l,
                            analyticsContext: u,
                            analyticsLocations: o,
                            source: "social-layer-storefront-embed",
                        })));
            },
            [n, l, a, u, o],
        ),
        p = i.useCallback(() => {
            a(eC.bB.WISHLIST_BUTTON);
        }, [a]),
        b = i.useMemo(() => c()(eu.o, { [eu.H5]: t }), [t]);
    return (0, r.jsxs)("div", {
        className: eu.zu,
        children: [
            2 === s &&
                (0, r.jsx)(x.D, {
                    className: c()(b, eu.gy),
                    onClick: m,
                    tabIndex: d,
                    children: (0, r.jsx)(P.A, { size: "refresh_sm", color: "currentColor" }),
                }),
            (0, r.jsx)(e_._, {
                sku: n,
                isCardHovered: t,
                trackButtonClick: p,
                className: c()(b, eu.ij),
                location: "social_layer_storefront_card",
                tabIndex: d,
            }),
        ],
    });
}
function eE(e) {
    let {
            positionInSection: l,
            skuId: t,
            variant: a = 0,
            onClick: s,
            className: o,
            showOrbsOnly: x = !1,
            unavailableLabel: P,
            analyticsLocations: J,
            disableMultiSelect: el = !1,
            listItemProps: en,
        } = e,
        et = (0, b.k)(),
        er = en?.tabIndex,
        ei = i.useRef(null),
        ea = i.useRef(null),
        eo = (0, u.bG)([O.A], () => O.A.get(t)),
        e_ = 3 === a,
        eN = (0, T.uS)(eo?.applicationId),
        eA = null != eo && !eo.available && !eN,
        eE = eA ? (P ?? ec.intl.string(ec.t.RWouSQ)) : null,
        { guildId: eP } = (0, B.nG)(eo?.applicationId),
        eT = eo?.applicationId,
        eR = (0, u.bG)([M.A], () => (0, _.M)(M.A.theme)),
        eS = (0, u.bG)([N.Ay], () => N.Ay.useReducedMotion),
        eM = D.Q_.useSetting(),
        { isHoveringOrFocusing: eD } = (0, E.A)(ei),
        eO = (0, W.jM)(),
        { analyticsLocations: eH } = (0, A.Ay)(J ?? []),
        eL = i.useRef({ positionInSection: l, analyticsLocations: eH }),
        [ew, eB] = i.useState(!1),
        eF = (0, u.bG)([G.A], () => (null != t ? G.A.getNormalizedSKUEligibility(t) : void 0), [t]),
        {
            shouldShowCard: eW,
            cardImage: eU,
            cardBackgroundImage: eG,
        } = (function (e, l, n) {
            let t = (0, u.bG)([O.A], () => O.A.get(e)),
                [r, a] = i.useState(!1),
                [s, o] = i.useState(!1),
                c = i.useMemo(() => (0, B.xf)(t, { size: n ? 2048 : 1024 }), [t, n]),
                d = i.useMemo(() => (0, B.fq)(t, { size: n ? 2048 : 512 }), [t, n]);
            return (
                i.useEffect(() => {
                    if (t?.id == null || r || !l) return;
                    if (null == d) return void a(!0);
                    let e = new Image();
                    return (
                        (e.src = d.toString()),
                        (e.onload = () => {
                            a(!0);
                        }),
                        (e.onerror = () => {
                            a(!0);
                        }),
                        () => {
                            ((e.onerror = null), (e.onload = null), (e.src = ""));
                        }
                    );
                }, [d, l, r, t?.id]),
                i.useEffect(() => {
                    if (t?.id == null || s || !l) return;
                    if (null == c) return void o(!0);
                    let e = !0;
                    return (
                        (0, z.l0)(c.toString()).finally(() => {
                            e && o(!0);
                        }),
                        () => {
                            e = !1;
                        }
                    );
                }, [s, c, l, t?.id]),
                { shouldShowCard: i.useMemo(() => r && s, [r, s]), cardImage: d, cardBackgroundImage: c }
            );
        })(t, ew, e_),
        e$ = (0, S.JL)({ sku: eo }),
        ez = e$?.amount,
        { display: eK, reward: eY, offers: eJ } = (0, K.b)({ surface: "card", applicationId: eT, skuId: t }),
        eQ = i.useMemo(() => eJ.find((e) => e.type === R.B8.ORB_REDEMPTION) ?? null, [eJ]),
        eV = (0, $.oG)({ orbPriceAmount: ez, spendOrbsOffer: eQ }),
        eZ = (0, k.h)(eo?.applicationId),
        {
            isSelectionActive: eq,
            selected: eX,
            setSelected: e0,
            disabled: e1,
        } = (0, Z.SS)(t, eo?.applicationId, { disabled: el }),
        {
            priceComponent: e3,
            discountPrice: e8,
            extendedHeight: e2,
            purchaseButtonText: e9,
            shownPriceDetails: e4,
        } = (function (e) {
            let { sku: l, orbsGate: n, orbPriceAmount: t, promotion: a, reward: s, showOrbsOnly: o = !1 } = e,
                c = (0, S.ou)({ sku: l }),
                { normalPrice: u, discountedPrice: d, userPrice: x } = (0, S.j9)(c),
                b = (0, L.$)(c, x),
                _ = i.useMemo(
                    () =>
                        null == s || s.type !== R.Ns.ACTION || s.amount <= 0
                            ? null
                            : (0, r.jsx)("div", {
                                  className: eu.pt,
                                  children: (0, r.jsx)(m.E, {
                                      variant: "body-sm/semibold",
                                      color: "currentColor",
                                      children: ec.intl.format(ec.t.GiVd2Q, {
                                          orbCount: s.amount,
                                          orbIconHook: () =>
                                              (0, r.jsx)(
                                                  p.OrbsIcon,
                                                  { size: "xs", color: "currentColor" },
                                                  "orbs-icon",
                                              ),
                                      }),
                                  }),
                              }),
                    [s],
                );
            return i.useMemo(() => {
                let e = {
                    currency: c.userPrice?.currency ?? c.normalPrice?.currency ?? null,
                    price: c.userPrice?.amount ?? null,
                    regularPrice: c.normalPrice?.amount ?? null,
                };
                return null != l && (0, w.mC)(l)
                    ? a?.flavor === "nitro" && null != d
                        ? {
                              priceComponent: (0, r.jsx)(eb.A, { discountedPrice: d, normalPrice: u }),
                              discountPrice: c,
                              extendedHeight: !1,
                              purchaseButtonText: b,
                              shownPriceDetails: { ...e, orbsAmount: null },
                          }
                        : o && null != t && t > 0
                          ? {
                                priceComponent: (0, r.jsx)(ex.O, {
                                    variant: "body-md/semibold",
                                    orbPrice: t,
                                    color: "text-overlay-light",
                                }),
                                extendedHeight: !1,
                                purchaseButtonText: b,
                                shownPriceDetails: { currency: null, price: null, regularPrice: null, orbsAmount: t },
                            }
                          : "HIDDEN" !== n && null != t
                            ? {
                                  priceComponent: (0, r.jsx)(ex.A, {
                                      orbsGate: n,
                                      className: eu.p6,
                                      orbPrice: t,
                                      fiatPrice: u,
                                      textDefaultColor: "text-overlay-light",
                                  }),
                                  extendedHeight: !1,
                                  purchaseButtonText: b,
                                  shownPriceDetails: { ...e, orbsAmount: t },
                              }
                            : null != d
                              ? {
                                    priceComponent: (0, r.jsxs)("div", {
                                        children: [
                                            (0, r.jsxs)("div", {
                                                className: eu.p6,
                                                children: [
                                                    null != u &&
                                                        (0, r.jsx)(m.E, {
                                                            className: eu.of,
                                                            variant: "body-md/medium",
                                                            color: "text-muted",
                                                            lineClamp: 1,
                                                            children: u,
                                                        }),
                                                    (0, r.jsx)(m.E, {
                                                        variant: "body-md/semibold",
                                                        color: "text-overlay-light",
                                                        lineClamp: 1,
                                                        children: d,
                                                    }),
                                                ],
                                            }),
                                            _,
                                        ],
                                    }),
                                    discountPrice: c,
                                    extendedHeight: null != _,
                                    purchaseButtonText: b,
                                    shownPriceDetails: { ...e, orbsAmount: null },
                                }
                              : {
                                    priceComponent: (0, r.jsxs)(r.Fragment, {
                                        children: [
                                            (0, r.jsx)(m.E, {
                                                variant: "body-md/semibold",
                                                color: "text-overlay-light",
                                                lineClamp: 1,
                                                children: u,
                                            }),
                                            _,
                                        ],
                                    }),
                                    extendedHeight: !1,
                                    purchaseButtonText: b,
                                    shownPriceDetails: { ...e, orbsAmount: null },
                                }
                    : {
                          priceComponent: null,
                          extendedHeight: !1,
                          purchaseButtonText: b,
                          shownPriceDetails: { currency: null, price: null, regularPrice: null, orbsAmount: null },
                      };
            }, [l, a, d, u, o, t, n, _, c, b]);
        })({ sku: eo, orbsGate: eV, orbPriceAmount: ez, promotion: eK, reward: eY, showOrbsOnly: x }),
        e7 = 2 !== a && eW ? e4 : eI,
        e5 = i.useCallback((e) => {
            eB(e);
        }, []),
        e6 = i.useMemo(
            () => c()(eu.Nr, { [eu.ax]: 0 === a, [eu.GW]: 1 === a, [eu.jz]: 2 === a, [eu.WB]: 3 === a }),
            [a],
        ),
        { handleCardHover: le, handleCardUnhover: ll } = (function (e) {
            let {
                    skuId: l,
                    applicationId: n,
                    guildId: t,
                    analyticsContext: r,
                    positionInSection: a,
                    analyticsLocations: s,
                    shownPriceDetails: o,
                } = e,
                c = i.useRef(!1),
                u = i.useRef(r),
                d = i.useRef({ positionInSection: a, analyticsLocations: s, shownPriceDetails: o });
            return (
                i.useEffect(() => {
                    u.current = r;
                }, [r]),
                i.useEffect(() => {
                    d.current = { positionInSection: a, analyticsLocations: s, shownPriceDetails: o };
                }, [a, s, o]),
                {
                    handleCardHover: i.useCallback(() => {
                        if (!c.current) {
                            let {
                                    sessionId: e,
                                    guildId: r,
                                    applicationId: i,
                                    pageIndex: a,
                                    pageTitle: s,
                                    pageSection: o,
                                    pageSectionTitle: m,
                                    isUserGuildMember: p,
                                    pageHasLeaderboard: x,
                                } = u.current,
                                { positionInSection: b, analyticsLocations: _, shownPriceDetails: f } = d.current;
                            (H.default.track(es.HAw.SLAYER_STOREFRONT_CARD_HOVERED, {
                                slayer_storefront_session_id: e,
                                sku_id: l,
                                guild_id: t ?? r,
                                application_id: n ?? i,
                                page_index: a,
                                page_title: s,
                                page_section: o,
                                page_section_title: m,
                                position_in_section: b,
                                is_user_guild_member: p,
                                page_has_leaderboard: x,
                                price: f.price,
                                regular_price: f.regularPrice,
                                currency: f.currency,
                                orbs_amount: f.orbsAmount,
                                location_stack: _,
                            }),
                                (c.current = !0));
                        }
                    }, [l, n, t]),
                    handleCardUnhover: i.useCallback(() => {
                        c.current = !1;
                    }, []),
                }
            );
        })({
            skuId: t,
            applicationId: eT,
            guildId: eP,
            analyticsContext: eO,
            positionInSection: l,
            analyticsLocations: eH,
            shownPriceDetails: e7,
        }),
        { handleCardVisibilityChange: ln } = (function (e) {
            let {
                    skuId: l,
                    applicationId: n,
                    guildId: t,
                    analyticsContext: r,
                    positionInSection: a,
                    analyticsLocations: s,
                    shownPriceDetails: o,
                } = e,
                c = i.useRef(null),
                u = i.useRef(r),
                d = i.useRef({ positionInSection: a, analyticsLocations: s, shownPriceDetails: o });
            (i.useEffect(() => {
                u.current = r;
            }, [r]),
                i.useEffect(() => {
                    d.current = { positionInSection: a, analyticsLocations: s, shownPriceDetails: o };
                }, [a, s, o]));
            let m = i.useCallback(() => {
                    let {
                            placement: e,
                            sessionId: r,
                            guildId: i,
                            applicationId: a,
                            pageIndex: s,
                            pageTitle: o,
                            pageSection: c,
                            pageSectionTitle: m,
                            isUserGuildMember: p,
                            pageHasLeaderboard: x,
                        } = u.current,
                        { positionInSection: b, analyticsLocations: _, shownPriceDetails: f } = d.current;
                    (H.default.track(es.HAw.SLAYER_STOREFRONT_CARD_IMPRESSION, {
                        placement: e,
                        slayer_storefront_session_id: r,
                        sku_id: l,
                        sku_storefront_promotion_id: (0, Y.Z)(l),
                        guild_id: t ?? i,
                        application_id: n ?? a,
                        page_index: s,
                        page_title: o,
                        page_section: c,
                        page_section_title: m,
                        position_in_section: b,
                        is_user_guild_member: p,
                        page_has_leaderboard: x,
                        price: f.price,
                        regular_price: f.regularPrice,
                        currency: f.currency,
                        orbs_amount: f.orbsAmount,
                        location_stack: _,
                    }),
                        eg.A.increment({
                            name: eh.K.SLAYER_STOREFRONT_CARD_IMPRESSION,
                            tags: [`placement:${e ?? "unknown"}`],
                        }));
                }, [l, n, t]),
                p = i.useCallback(
                    (e) => {
                        e
                            ? null === c.current &&
                              (c.current = window.setTimeout(() => {
                                  (m(), (c.current = null));
                              }, 1e3))
                            : null !== c.current && (clearTimeout(c.current), (c.current = null));
                    },
                    [m],
                );
            return (
                i.useEffect(
                    () => () => {
                        null !== c.current && (clearTimeout(c.current), (c.current = null));
                    },
                    [],
                ),
                { handleCardVisibilityChange: p }
            );
        })({
            skuId: t,
            applicationId: eT,
            guildId: eP,
            analyticsContext: eO,
            positionInSection: l,
            analyticsLocations: eH,
            shownPriceDetails: e7,
        });
    i.useEffect(() => {
        ln(ew);
    }, [ew]);
    let lt = i.useCallback(
            (e) => {
                let { analyticsLocations: l, positionInSection: n } = eL.current,
                    {
                        sessionId: r,
                        guildId: i,
                        applicationId: a,
                        pageIndex: s,
                        pageTitle: o,
                        pageSection: c,
                        pageSectionTitle: u,
                        isUserGuildMember: d,
                        pageHasLeaderboard: m,
                    } = eO;
                H.default.track(es.HAw.SLAYER_STOREFRONT_CARD_ELEMENT_CLICKED, {
                    slayer_storefront_session_id: r,
                    sku_id: t,
                    sku_storefront_promotion_id: (0, Y.Z)(t),
                    guild_id: eP ?? i,
                    application_id: eT ?? a,
                    page_index: s,
                    page_title: o,
                    page_section: c,
                    page_section_title: u,
                    position_in_section: n,
                    is_user_guild_member: d,
                    page_has_leaderboard: m,
                    cta_type: e,
                    price: e7.price,
                    regular_price: e7.regularPrice,
                    currency: e7.currency,
                    orbs_amount: e7.orbsAmount,
                    location_stack: l,
                });
            },
            [t, eT, eP, eO, e7],
        ),
        { primaryIconAsset: lr, primaryIconLabel: li } = i.useMemo(() => (0, B.Cv)(eo, eT), [eo, eT]),
        { viewProductDetails: la } = (0, U.H)(),
        ls = i.useMemo(() => {
            if (!eW) return "none";
            if (3 === a) return;
            let [e, l] = ey[a];
            return `linear-gradient(to top, ${ej} ${30 + e}%, ${ev} ${30 + l}%)`;
        }, [a, eW]),
        lo = i.useCallback(() => {
            null != eT && (0, F.iR)(eT, t);
        }, [eT, t]),
        lc = i.useCallback(() => {
            (le(),
                null != eT &&
                    (ea.current = setTimeout(() => {
                        (0, F.iR)(eT, t);
                    }, 1e3)));
        }, [eT, t, le]),
        lu = i.useCallback(() => {
            (ll(), null != ea.current && (clearTimeout(ea.current), (ea.current = null)));
        }, [ll]);
    i.useEffect(
        () => () => {
            null != ea.current && clearTimeout(ea.current);
        },
        [],
    );
    let ld = i.useCallback(() => {
            null != eT && la?.(t, eT, eo?.slug);
        }, [eT, t, eo?.slug, la]),
        lm = i.useCallback(
            (e) => {
                null != s && eo?.applicationId != null ? s(e, { skuId: t, applicationId: eo.applicationId }) : ld();
            },
            [s, eo?.applicationId, t, ld],
        ),
        lp = i.useCallback(
            (e) => {
                if (eq) {
                    e1 || e0(!eX);
                    return;
                }
                (lt(eC.bB.CARD), lm(e));
            },
            [eq, lt, lm, e0, eX, e1],
        ),
        lx = i.useCallback(
            (e) => {
                eM &&
                    (0, v.L3)(e, async () => {
                        let { default: e } = await n.e(897249).then(n.bind(n, 10680));
                        return (l) => (0, r.jsx)(e, { ...l, skuId: t });
                    });
            },
            [eM, t],
        ),
        lb = i.useMemo(() => [...eH, I.A.SLAYER_STOREFRONT_CARD_PURCHASE_BUTTON], [eH]),
        l_ = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != eZ &&
                        null != eo &&
                        (lt(eC.bB.BUY_WITH_ORBS_BUTTON),
                        (0, V.n)(eo, {
                            guildId: eP,
                            contextKey: et,
                            onComplete: () => {
                                (0, Q.n)({ sku: eo, application: eZ, analyticsLocations: lb, contextKey: et });
                            },
                            analyticsLocations: lb,
                        })));
            },
            [eo, eZ, eP, lt, lb, et],
        ),
        lf = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != eo &&
                        (lt(eC.bB.BUY_BUTTON),
                        (0, V.a)(eo, { isGift: !1 }, { analyticsLocations: lb, guildId: eP, contextKey: et })));
            },
            [eo, eP, lt, lb, et],
        ),
        lh = i.useCallback(
            (e) => {
                (e.stopPropagation(), lt(eC.bB.VIEW_DETAILS_BUTTON), lm(e));
            },
            [lt, lm],
        ),
        lg = eo?.exclusive === !0 && 2 !== a,
        lC = i.useMemo(
            () =>
                null != eE
                    ? (0, r.jsx)(f.$, {
                          variant: "primary",
                          onClick: lh,
                          text: eE,
                          minWidth: 0,
                          fullWidth: !0,
                          tabIndex: er,
                      })
                    : "CAN_CHECKOUT" === eV
                      ? (0, r.jsx)(f.$, {
                            variant: "primary",
                            onMouseDown: lo,
                            onClick: l_,
                            "aria-label": ec.intl.formatToPlainString(ec.t.yi41qQ, { orbPrice: ez }),
                            text: ec.intl.format(ec.t.JC15qj, {
                                orbPrice: ez,
                                orbIconHook: () =>
                                    (0, r.jsx)(
                                        p.OrbsIcon,
                                        { className: eu.fN, size: "sm", color: "currentColor" },
                                        "orbs-icon",
                                    ),
                            }),
                            minWidth: 0,
                            fullWidth: !0,
                            tabIndex: er,
                        })
                      : (0, r.jsx)(f.$, {
                            variant: "primary",
                            onMouseDown: lo,
                            onClick: lf,
                            text: e9,
                            minWidth: 0,
                            fullWidth: !0,
                            tabIndex: er,
                        }),
            [eE, lh, eV, l_, lf, lo, ez, e9, er],
        );
    if (null == eo) return null;
    let ly = e3;
    eW ? null != eE && (ly = (0, r.jsx)(ef.l, { label: eE })) : (ly = (0, r.jsx)(ep, {}));
    let lj = lg ? (0, r.jsx)("div", { className: eu.mN, "aria-hidden": !0 }) : null,
        lv = (0, r.jsx)(d.L, {
            innerRef: ei,
            onChange: e5,
            threshold: 0,
            children: (0, r.jsxs)(h.s, {
                onClick: lp,
                onContextMenu: lx,
                onMouseEnter: lc,
                onMouseLeave: lu,
                className: c()(e6, { [eu.Zl]: !eS && 2 !== a, [eu.BN]: eR, [eR ? eu.Mn : eu.YF]: eD, [eu.Rc]: !eW }, o),
                ref: ei,
                buttonProps: { ...en, role: "button" },
                onFocus: () => en?.onFocus?.(),
                "aria-label": null != eE ? `${eo.name}, ${eE}` : eo.name,
                children: [
                    (0, r.jsx)(ed, {
                        sku: eo,
                        discountPrice: e8,
                        isEmbedded: 2 === a,
                        isUnavailable: null != eE,
                        isSelectionActive: eq,
                        selected: eX,
                        disabled: e1,
                    }),
                    (0, r.jsx)(ek, {
                        sku: eo,
                        guildId: eP,
                        isCardHovered: eD,
                        variant: a,
                        trackCardClick: lt,
                        analyticsLocations: eH,
                        analyticsContext: eO,
                        tabIndex: er,
                    }),
                    null != eU
                        ? eW
                            ? (0, r.jsx)(X.A, {
                                  containerClassName: eu.Vl,
                                  foregroundImageClassName: eu.wP,
                                  cardImage: eU,
                                  altText: eo.name,
                                  shape: "custom",
                                  backgroundImageClassName: eu.GC,
                                  cardBackgroundImage: eG,
                                  cssPosition: "absolute",
                              })
                            : (0, r.jsx)(em, {})
                        : (0, r.jsx)("div", {
                              className: eu.t7,
                              children: (0, r.jsx)(g.TicketIcon, {
                                  color: "white",
                                  size: "custom",
                                  height: 80,
                                  width: 80,
                                  className: eu.Cw,
                              }),
                          }),
                    2 !== a
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsx)("div", { className: eu.iZ, style: { background: ls } }),
                                  (0, r.jsx)(C.N, {
                                      theme: es.NJ8.DARK,
                                      children: (e) =>
                                          (0, r.jsxs)("div", {
                                              className: c()(eu.zH, e),
                                              children: [
                                                  (0, r.jsxs)("div", {
                                                      className: c()(eu.gn, {
                                                          [eu.ov]: null == eE && !(0, w.mC)(eo),
                                                          [eu.w4]: null == eE && e2,
                                                      }),
                                                      children: [
                                                          eW &&
                                                              (0, r.jsx)("div", {
                                                                  className: eu.S1,
                                                                  children: (0, r.jsx)(q.V, {
                                                                      textColor: "text-overlay-light",
                                                                  }),
                                                              }),
                                                          eW
                                                              ? (0, r.jsxs)(r.Fragment, {
                                                                    children: [
                                                                        null != lr &&
                                                                            (0, r.jsx)("img", {
                                                                                src: lr.toString(),
                                                                                alt: li,
                                                                                className: eu.ye,
                                                                            }),
                                                                        (0, r.jsx)(m.E, {
                                                                            className: 3 === a ? eu.TJ : void 0,
                                                                            color: "text-overlay-light",
                                                                            variant: "body-md/medium",
                                                                            lineClamp: 1,
                                                                            children: eo.name,
                                                                        }),
                                                                    ],
                                                                })
                                                              : (0, r.jsx)(ep, {}),
                                                      ],
                                                  }),
                                                  (0, r.jsx)("div", { className: eu.iQ, children: ly }),
                                              ],
                                          }),
                                  }),
                                  (0, r.jsx)("div", {
                                      className: eu.li,
                                      children: (0, r.jsxs)(y.e, {
                                          wrap: !1,
                                          fullWidth: !0,
                                          children: [
                                              eA || eF
                                                  ? lC
                                                  : (0, r.jsx)(j.m, {
                                                        text: ec.intl.string(ec.t.IqlPbQ),
                                                        children: (0, r.jsx)(f.$, {
                                                            variant: "primary",
                                                            onClick: lh,
                                                            text: ec.intl.string(ec.t.KLBTgF),
                                                            minWidth: 0,
                                                            fullWidth: !0,
                                                            tabIndex: er,
                                                        }),
                                                    }),
                                              !eA &&
                                                  (0, r.jsx)(ee.A, {
                                                      tabIndex: er,
                                                      tooltipAriaHidden: 3 === a,
                                                      onGift: (e) => {
                                                          (e.stopPropagation(),
                                                              lt(eC.bB.GIFT_BUTTON),
                                                              (0, V.a)(
                                                                  eo,
                                                                  { isGift: !0 },
                                                                  {
                                                                      analyticsLocations: [
                                                                          ...eH,
                                                                          I.A.SLAYER_STOREFRONT_CARD_GIFT_BUTTON,
                                                                      ],
                                                                      contextKey: et,
                                                                  },
                                                              ));
                                                      },
                                                  }),
                                          ],
                                      }),
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
        });
    return lg ? (0, r.jsxs)("div", { className: eu.ur, children: [lj, lv] }) : lv;
}
