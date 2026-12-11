l.d(n, { yf: () => eP, s6: () => eE, Ay: () => eA });
var t,
    r = l(477900),
    i = l(582128),
    a = l(310784),
    o = l.n(a),
    s = l(503698),
    c = l.n(s),
    u = l(855986),
    d = l(831259),
    m = l(834730),
    p = l(318254),
    x = l(939249),
    _ = l(638495),
    b = l(366010),
    f = l(43990),
    h = l(890856),
    g = l(638916),
    C = l(821609),
    v = l(825484),
    j = l(866665),
    y = l(442433),
    E = l(775602),
    N = l(793574),
    P = l(688810),
    I = l(429913),
    A = l(713517),
    k = l(427209),
    R = l(977445),
    T = l(288106),
    S = l(993046),
    M = l(413599),
    D = l(253932),
    O = l(67480),
    L = l(129230),
    H = l(205177),
    w = l(969724),
    B = l(871123),
    F = l(733391),
    G = l(439303),
    U = l(353281),
    W = l(832163),
    K = l(69236),
    $ = l(654107),
    z = l(2157),
    Y = l(898523),
    J = l(345938),
    V = l(510022),
    Q = l(306984),
    Z = l(381999),
    q = l(971146),
    X = l(366523),
    ee = l(300182),
    en = l(536637),
    el = l.n(en),
    et = l(658675),
    er = l(805251),
    ei = l(278416),
    ea = l(263911),
    eo = l(652215),
    es = l(804280),
    ec = l(146587),
    eu = l(434078);
function ed(e) {
    let {
            sku: n,
            discountPrice: l,
            isEmbedded: t,
            isUnavailable: a,
            isSelectionActive: o,
            selected: s,
            disabled: c,
        } = e,
        u = i.useMemo(() => {
            let e = n.tenantMetadata?.socialLayer?.expiresAt;
            if (null == e) return null;
            let l = el()(),
                t = Math.max(el()(e).diff(l, "days"), 1);
            return t <= 3 ? ec.intl.formatToPlainString(ec.t.PWw4Vp, { days: t }) : null;
        }, [n.tenantMetadata?.socialLayer?.expiresAt]);
    if (o) return (0, r.jsx)("div", { className: eu.HI, children: (0, r.jsx)(et.P, { checked: s, disabled: c }) });
    if (a) return null;
    let d =
            !t &&
            l?.discountPercent != null &&
            l.discountPercent > 0 &&
            l.discountPercent < 100 &&
            null != l.normalPrice &&
            null != l.discountedPrice &&
            l.normalPrice.currency === l.discountedPrice.currency &&
            l.discountedPrice.amount < l.normalPrice.amount
                ? l.discountPercent
                : null,
        m = null;
    return (
        n.exclusive
            ? (m = (0, r.jsx)(ea.I, {}))
            : null != d
              ? (m = (0, r.jsx)(C.N, {
                    theme: eo.NJ8.DARK,
                    children: (e) =>
                        (0, r.jsx)("div", {
                            className: e,
                            children: (0, r.jsx)(er.E, {
                                variant: "inverted",
                                icon: ei.TagIcon,
                                type: { text: ec.intl.formatToPlainString(es.default["4C4nNA"], { percentage: d }) },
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
var ex = l(533772),
    e_ = l(821707),
    eb = l(743693),
    ef = l(249434),
    eh = l(731738),
    eg = l(913379),
    eC = l(995393);
let ev = [
        [0, 50],
        [0, 50],
        [0, 40],
    ],
    ej = o()("#000000").darken(1.5).alpha(0.9).hex(),
    ey = o()("#000000").alpha(0).hex();
var eE =
    (((t = {})[(t.SMALL = 0)] = "SMALL"),
    (t[(t.MEDIUM = 1)] = "MEDIUM"),
    (t[(t.EMBEDDED = 2)] = "EMBEDDED"),
    (t[(t.FULL_WIDTH = 3)] = "FULL_WIDTH"),
    t);
let eN = { currency: null, price: null, regularPrice: null, orbsAmount: null };
function eP() {
    return (0, r.jsx)("div", {
        "aria-hidden": !0,
        className: c()(eu.Nr, eu.ax, eu.Yf),
        children: (0, r.jsxs)("div", { className: eu.zH, children: [(0, r.jsx)(ep, {}), (0, r.jsx)(ep, {})] }),
    });
}
function eI(e) {
    let {
            guildId: n,
            sku: l,
            isCardHovered: t,
            trackCardClick: a,
            variant: o,
            analyticsLocations: s,
            analyticsContext: u,
            tabIndex: d,
        } = e,
        m = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != l &&
                        (a(eC.bB.FORWARD_BUTTON),
                        (0, J.d)({
                            sku: l,
                            guildId: n,
                            analyticsContext: u,
                            analyticsLocations: s,
                            source: "social-layer-storefront-embed",
                        })));
            },
            [l, n, a, u, s],
        ),
        p = i.useCallback(() => {
            a(eC.bB.WISHLIST_BUTTON);
        }, [a]),
        _ = i.useMemo(() => c()(eu.o, { [eu.H5]: t }), [t]);
    return (0, r.jsxs)("div", {
        className: eu.zu,
        children: [
            2 === o &&
                (0, r.jsx)(x.D, {
                    className: c()(_, eu.gy),
                    onClick: m,
                    tabIndex: d,
                    children: (0, r.jsx)(k.A, { size: "refresh_sm", color: "currentColor" }),
                }),
            (0, r.jsx)(eb._, {
                sku: l,
                isCardHovered: t,
                trackButtonClick: p,
                className: c()(_, eu.ij),
                location: "social_layer_storefront_card",
                tabIndex: d,
            }),
        ],
    });
}
function eA(e) {
    let {
            positionInSection: n,
            skuId: t,
            variant: a = 0,
            onClick: o,
            className: s,
            showOrbsOnly: x = !1,
            unavailableLabel: k,
            analyticsLocations: J,
            disableMultiSelect: en = !1,
            listItemProps: el,
        } = e,
        et = (0, _.k)(),
        er = el?.tabIndex,
        ei = i.useRef(null),
        ea = i.useRef(null),
        es = (0, u.bG)([O.A], () => O.A.get(t)),
        eb = 3 === a,
        eE = (0, R.uS)(es?.applicationId),
        eP = null != es && !es.available && !eE,
        eA = eP ? (k ?? ec.intl.string(ec.t.RWouSQ)) : null,
        { guildId: ek } = (0, B.nG)(es?.applicationId),
        eR = es?.applicationId,
        eT = (0, u.bG)([M.A], () => (0, b.M)(M.A.theme)),
        eS = (0, u.bG)([E.Ay], () => E.Ay.useReducedMotion),
        eM = D.Q_.useSetting(),
        { isHoveringOrFocusing: eD } = (0, A.A)(ei),
        eO = (0, G.jM)(),
        { analyticsLocations: eL } = (0, P.Ay)(J ?? []),
        eH = i.useRef({ positionInSection: n, analyticsLocations: eL }),
        [ew, eB] = i.useState(!1),
        eF = (0, u.bG)([W.A], () => (null != t ? W.A.getNormalizedSKUEligibility(t) : void 0), [t]),
        {
            shouldShowCard: eG,
            cardImage: eU,
            cardBackgroundImage: eW,
        } = (function (e, n, l) {
            let t = (0, u.bG)([O.A], () => O.A.get(e)),
                [r, a] = i.useState(!1),
                [o, s] = i.useState(!1),
                c = i.useMemo(() => (0, B.xf)(t, { size: l ? 2048 : 1024 }), [t, l]),
                d = i.useMemo(() => (0, B.fq)(t, { size: l ? 2048 : 512 }), [t, l]);
            return (
                i.useEffect(() => {
                    if (t?.id == null || r || !n) return;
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
                }, [d, n, r, t?.id]),
                i.useEffect(() => {
                    if (t?.id == null || o || !n) return;
                    if (null == c) return void s(!0);
                    let e = !0;
                    return (
                        (0, $.l0)(c.toString()).finally(() => {
                            e && s(!0);
                        }),
                        () => {
                            e = !1;
                        }
                    );
                }, [o, c, n, t?.id]),
                { shouldShowCard: i.useMemo(() => r && o, [r, o]), cardImage: d, cardBackgroundImage: c }
            );
        })(t, ew, eb),
        eK = (0, S.JL)({ sku: es }),
        e$ = eK?.amount,
        { display: ez, reward: eY, offers: eJ } = (0, z.b)({ surface: "card", applicationId: eR, skuId: t }),
        eV = i.useMemo(() => eJ.find((e) => e.type === T.B8.ORB_REDEMPTION) ?? null, [eJ]),
        eQ = (0, K.oG)({ orbPriceAmount: e$, spendOrbsOffer: eV }),
        eZ = (0, I.h)(es?.applicationId),
        {
            isSelectionActive: eq,
            selected: eX,
            setSelected: e0,
            disabled: e1,
        } = (0, Z.SS)(t, es?.applicationId, { disabled: en }),
        {
            priceComponent: e3,
            discountPrice: e8,
            extendedHeight: e2,
            purchaseButtonText: e9,
            shownPriceDetails: e4,
        } = (function (e) {
            let { sku: n, orbsGate: l, orbPriceAmount: t, promotion: a, reward: o, showOrbsOnly: s = !1 } = e,
                c = (0, S.ou)({ sku: n }),
                { normalPrice: u, discountedPrice: d, userPrice: x } = (0, S.j9)(c),
                _ = (0, H.$)(c, x),
                b = i.useMemo(
                    () =>
                        null == o || o.type !== T.Ns.ACTION || o.amount <= 0
                            ? null
                            : (0, r.jsx)("div", {
                                  className: eu.pt,
                                  children: (0, r.jsx)(m.E, {
                                      variant: "body-sm/semibold",
                                      color: "currentColor",
                                      children: ec.intl.format(ec.t.GiVd2Q, {
                                          orbCount: o.amount,
                                          orbIconHook: () =>
                                              (0, r.jsx)(
                                                  p.OrbsIcon,
                                                  { size: "xs", color: "currentColor" },
                                                  "orbs-icon",
                                              ),
                                      }),
                                  }),
                              }),
                    [o],
                );
            return i.useMemo(() => {
                let e = {
                    currency: c.userPrice?.currency ?? c.normalPrice?.currency ?? null,
                    price: c.userPrice?.amount ?? null,
                    regularPrice: c.normalPrice?.amount ?? null,
                };
                return null != n && (0, w.mC)(n)
                    ? a?.flavor === "nitro" && null != d
                        ? {
                              priceComponent: (0, r.jsx)(e_.A, { discountedPrice: d, normalPrice: u }),
                              discountPrice: c,
                              extendedHeight: !1,
                              purchaseButtonText: _,
                              shownPriceDetails: { ...e, orbsAmount: null },
                          }
                        : s && null != t && t > 0
                          ? {
                                priceComponent: (0, r.jsx)(ex.O, {
                                    variant: "body-md/semibold",
                                    orbPrice: t,
                                    color: "text-overlay-light",
                                }),
                                extendedHeight: !1,
                                purchaseButtonText: _,
                                shownPriceDetails: { currency: null, price: null, regularPrice: null, orbsAmount: t },
                            }
                          : "HIDDEN" !== l && null != t
                            ? {
                                  priceComponent: (0, r.jsx)(ex.A, {
                                      orbsGate: l,
                                      className: eu.p6,
                                      orbPrice: t,
                                      fiatPrice: u,
                                      textDefaultColor: "text-overlay-light",
                                  }),
                                  extendedHeight: !1,
                                  purchaseButtonText: _,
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
                                            b,
                                        ],
                                    }),
                                    discountPrice: c,
                                    extendedHeight: null != b,
                                    purchaseButtonText: _,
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
                                            b,
                                        ],
                                    }),
                                    extendedHeight: !1,
                                    purchaseButtonText: _,
                                    shownPriceDetails: { ...e, orbsAmount: null },
                                }
                    : {
                          priceComponent: null,
                          extendedHeight: !1,
                          purchaseButtonText: _,
                          shownPriceDetails: { currency: null, price: null, regularPrice: null, orbsAmount: null },
                      };
            }, [n, a, d, u, s, t, l, b, c, _]);
        })({ sku: es, orbsGate: eQ, orbPriceAmount: e$, promotion: ez, reward: eY, showOrbsOnly: x }),
        e7 = 2 !== a && eG ? e4 : eN,
        e5 = i.useCallback((e) => {
            eB(e);
        }, []),
        e6 = i.useMemo(
            () => c()(eu.Nr, { [eu.ax]: 0 === a, [eu.GW]: 1 === a, [eu.jz]: 2 === a, [eu.WB]: 3 === a }),
            [a],
        ),
        { handleCardHover: ne, handleCardUnhover: nn } = (function (e) {
            let {
                    skuId: n,
                    applicationId: l,
                    guildId: t,
                    analyticsContext: r,
                    positionInSection: a,
                    analyticsLocations: o,
                    shownPriceDetails: s,
                } = e,
                c = i.useRef(!1),
                u = i.useRef(r),
                d = i.useRef({ positionInSection: a, analyticsLocations: o, shownPriceDetails: s });
            return (
                i.useEffect(() => {
                    u.current = r;
                }, [r]),
                i.useEffect(() => {
                    d.current = { positionInSection: a, analyticsLocations: o, shownPriceDetails: s };
                }, [a, o, s]),
                {
                    handleCardHover: i.useCallback(() => {
                        if (!c.current) {
                            let {
                                    sessionId: e,
                                    guildId: r,
                                    applicationId: i,
                                    pageIndex: a,
                                    pageTitle: o,
                                    pageSection: s,
                                    pageSectionTitle: m,
                                    isUserGuildMember: p,
                                    pageHasLeaderboard: x,
                                } = u.current,
                                { positionInSection: _, analyticsLocations: b, shownPriceDetails: f } = d.current;
                            (L.default.track(eo.HAw.SLAYER_STOREFRONT_CARD_HOVERED, {
                                slayer_storefront_session_id: e,
                                sku_id: n,
                                guild_id: t ?? r,
                                application_id: l ?? i,
                                page_index: a,
                                page_title: o,
                                page_section: s,
                                page_section_title: m,
                                position_in_section: _,
                                is_user_guild_member: p,
                                page_has_leaderboard: x,
                                price: f.price,
                                regular_price: f.regularPrice,
                                currency: f.currency,
                                orbs_amount: f.orbsAmount,
                                location_stack: b,
                            }),
                                (c.current = !0));
                        }
                    }, [n, l, t]),
                    handleCardUnhover: i.useCallback(() => {
                        c.current = !1;
                    }, []),
                }
            );
        })({
            skuId: t,
            applicationId: eR,
            guildId: ek,
            analyticsContext: eO,
            positionInSection: n,
            analyticsLocations: eL,
            shownPriceDetails: e7,
        }),
        { handleCardVisibilityChange: nl } = (function (e) {
            let {
                    skuId: n,
                    applicationId: l,
                    guildId: t,
                    analyticsContext: r,
                    positionInSection: a,
                    analyticsLocations: o,
                    shownPriceDetails: s,
                } = e,
                c = i.useRef(null),
                u = i.useRef(r),
                d = i.useRef({ positionInSection: a, analyticsLocations: o, shownPriceDetails: s });
            (i.useEffect(() => {
                u.current = r;
            }, [r]),
                i.useEffect(() => {
                    d.current = { positionInSection: a, analyticsLocations: o, shownPriceDetails: s };
                }, [a, o, s]));
            let m = i.useCallback(() => {
                    let {
                            placement: e,
                            sessionId: r,
                            guildId: i,
                            applicationId: a,
                            pageIndex: o,
                            pageTitle: s,
                            pageSection: c,
                            pageSectionTitle: m,
                            isUserGuildMember: p,
                            pageHasLeaderboard: x,
                        } = u.current,
                        { positionInSection: _, analyticsLocations: b, shownPriceDetails: f } = d.current;
                    (L.default.track(eo.HAw.SLAYER_STOREFRONT_CARD_IMPRESSION, {
                        placement: e,
                        slayer_storefront_session_id: r,
                        sku_id: n,
                        sku_storefront_promotion_id: (0, Y.Z)(n),
                        guild_id: t ?? i,
                        application_id: l ?? a,
                        page_index: o,
                        page_title: s,
                        page_section: c,
                        page_section_title: m,
                        position_in_section: _,
                        is_user_guild_member: p,
                        page_has_leaderboard: x,
                        price: f.price,
                        regular_price: f.regularPrice,
                        currency: f.currency,
                        orbs_amount: f.orbsAmount,
                        location_stack: b,
                    }),
                        eg.A.increment({
                            name: eh.K.SLAYER_STOREFRONT_CARD_IMPRESSION,
                            tags: [`placement:${e ?? "unknown"}`],
                        }));
                }, [n, l, t]),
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
            applicationId: eR,
            guildId: ek,
            analyticsContext: eO,
            positionInSection: n,
            analyticsLocations: eL,
            shownPriceDetails: e7,
        });
    i.useEffect(() => {
        nl(ew);
    }, [ew]);
    let nt = i.useCallback(
            (e) => {
                let { analyticsLocations: n, positionInSection: l } = eH.current,
                    {
                        sessionId: r,
                        guildId: i,
                        applicationId: a,
                        pageIndex: o,
                        pageTitle: s,
                        pageSection: c,
                        pageSectionTitle: u,
                        isUserGuildMember: d,
                        pageHasLeaderboard: m,
                    } = eO;
                L.default.track(eo.HAw.SLAYER_STOREFRONT_CARD_ELEMENT_CLICKED, {
                    slayer_storefront_session_id: r,
                    sku_id: t,
                    sku_storefront_promotion_id: (0, Y.Z)(t),
                    guild_id: ek ?? i,
                    application_id: eR ?? a,
                    page_index: o,
                    page_title: s,
                    page_section: c,
                    page_section_title: u,
                    position_in_section: l,
                    is_user_guild_member: d,
                    page_has_leaderboard: m,
                    cta_type: e,
                    price: e7.price,
                    regular_price: e7.regularPrice,
                    currency: e7.currency,
                    orbs_amount: e7.orbsAmount,
                    location_stack: n,
                });
            },
            [t, eR, ek, eO, e7],
        ),
        { primaryIconAsset: nr, primaryIconLabel: ni } = i.useMemo(() => (0, B.Cv)(es, eR), [es, eR]),
        { viewProductDetails: na } = (0, U.H)(),
        no = i.useMemo(() => {
            if (!eG) return "none";
            if (3 === a) return;
            let [e, n] = ev[a];
            return `linear-gradient(to top, ${ej} ${30 + e}%, ${ey} ${30 + n}%)`;
        }, [a, eG]),
        ns = i.useCallback(() => {
            null != eR && (0, F.iR)(eR, t);
        }, [eR, t]),
        nc = i.useCallback(() => {
            (ne(),
                null != eR &&
                    (ea.current = setTimeout(() => {
                        (0, F.iR)(eR, t);
                    }, 1e3)));
        }, [eR, t, ne]),
        nu = i.useCallback(() => {
            (nn(), null != ea.current && (clearTimeout(ea.current), (ea.current = null)));
        }, [nn]);
    i.useEffect(
        () => () => {
            null != ea.current && clearTimeout(ea.current);
        },
        [],
    );
    let nd = i.useCallback(() => {
            null != eR && na?.(t, eR, es?.slug);
        }, [eR, t, es?.slug, na]),
        nm = i.useCallback(
            (e) => {
                null != o && es?.applicationId != null ? o(e, { skuId: t, applicationId: es.applicationId }) : nd();
            },
            [o, es?.applicationId, t, nd],
        ),
        np = i.useCallback(
            (e) => {
                if (eq) {
                    e1 || e0(!eX);
                    return;
                }
                (nt(eC.bB.CARD), nm(e));
            },
            [eq, nt, nm, e0, eX, e1],
        ),
        nx = i.useCallback(
            (e) => {
                eM &&
                    (0, y.L3)(e, async () => {
                        let { default: e } = await l.e(897249).then(l.bind(l, 10680));
                        return (n) => (0, r.jsx)(e, { ...n, skuId: t });
                    });
            },
            [eM, t],
        ),
        n_ = i.useMemo(() => [...eL, N.A.SLAYER_STOREFRONT_CARD_PURCHASE_BUTTON], [eL]),
        nb = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != eZ &&
                        null != es &&
                        (nt(eC.bB.BUY_WITH_ORBS_BUTTON),
                        (0, Q.n)(es, {
                            guildId: ek,
                            contextKey: et,
                            onComplete: () => {
                                (0, V.n)({ sku: es, application: eZ, analyticsLocations: n_, contextKey: et });
                            },
                            analyticsLocations: n_,
                        })));
            },
            [es, eZ, ek, nt, n_, et],
        ),
        nf = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    null != es &&
                        (nt(eC.bB.BUY_BUTTON),
                        (0, Q.a)(es, { isGift: !1 }, { analyticsLocations: n_, guildId: ek, contextKey: et })));
            },
            [es, ek, nt, n_, et],
        ),
        nh = i.useCallback(
            (e) => {
                (e.stopPropagation(), nt(eC.bB.VIEW_DETAILS_BUTTON), nm(e));
            },
            [nt, nm],
        ),
        ng = es?.exclusive === !0 && 2 !== a,
        nC = i.useMemo(
            () =>
                null != eA
                    ? (0, r.jsx)(f.$, {
                          variant: "primary",
                          onClick: nh,
                          text: eA,
                          minWidth: 0,
                          fullWidth: !0,
                          tabIndex: er,
                      })
                    : "CAN_CHECKOUT" === eQ
                      ? (0, r.jsx)(f.$, {
                            variant: "primary",
                            onMouseDown: ns,
                            onClick: nb,
                            "aria-label": ec.intl.formatToPlainString(ec.t.yi41qQ, { orbPrice: e$ }),
                            text: ec.intl.format(ec.t.JC15qj, {
                                orbPrice: e$,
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
                            onMouseDown: ns,
                            onClick: nf,
                            text: e9,
                            minWidth: 0,
                            fullWidth: !0,
                            tabIndex: er,
                        }),
            [eA, nh, eQ, nb, nf, ns, e$, e9, er],
        );
    if (null == es) return null;
    let nv = e3;
    eG ? null != eA && (nv = (0, r.jsx)(ef.l, { label: eA })) : (nv = (0, r.jsx)(ep, {}));
    let nj = ng ? (0, r.jsx)("div", { className: eu.mN, "aria-hidden": !0 }) : null,
        ny = (0, r.jsx)(d.L, {
            innerRef: ei,
            onChange: e5,
            threshold: 0,
            children: (0, r.jsxs)(h.s, {
                onClick: np,
                onContextMenu: nx,
                onMouseEnter: nc,
                onMouseLeave: nu,
                className: c()(e6, { [eu.Zl]: !eS && 2 !== a, [eu.BN]: eT, [eT ? eu.Mn : eu.YF]: eD, [eu.Rc]: !eG }, s),
                ref: ei,
                buttonProps: { ...el, role: "button" },
                onFocus: () => el?.onFocus?.(),
                "aria-label": null != eA ? `${es.name}, ${eA}` : es.name,
                children: [
                    (0, r.jsx)(ed, {
                        sku: es,
                        discountPrice: e8,
                        isEmbedded: 2 === a,
                        isUnavailable: null != eA,
                        isSelectionActive: eq,
                        selected: eX,
                        disabled: e1,
                    }),
                    (0, r.jsx)(eI, {
                        sku: es,
                        guildId: ek,
                        isCardHovered: eD,
                        variant: a,
                        trackCardClick: nt,
                        analyticsLocations: eL,
                        analyticsContext: eO,
                        tabIndex: er,
                    }),
                    null != eU
                        ? eG
                            ? (0, r.jsx)(X.A, {
                                  containerClassName: eu.Vl,
                                  foregroundImageClassName: eu.wP,
                                  cardImage: eU,
                                  altText: es.name,
                                  shape: "custom",
                                  backgroundImageClassName: eu.GC,
                                  cardBackgroundImage: eW,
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
                                  (0, r.jsx)("div", { className: eu.iZ, style: { background: no } }),
                                  (0, r.jsx)(C.N, {
                                      theme: eo.NJ8.DARK,
                                      children: (e) =>
                                          (0, r.jsxs)("div", {
                                              className: c()(eu.zH, e),
                                              children: [
                                                  (0, r.jsxs)("div", {
                                                      className: c()(eu.gn, {
                                                          [eu.ov]: null == eA && !(0, w.mC)(es),
                                                          [eu.w4]: null == eA && e2,
                                                      }),
                                                      children: [
                                                          eG &&
                                                              (0, r.jsx)("div", {
                                                                  className: eu.S1,
                                                                  children: (0, r.jsx)(q.V, {
                                                                      textColor: "text-overlay-light",
                                                                  }),
                                                              }),
                                                          eG
                                                              ? (0, r.jsxs)(r.Fragment, {
                                                                    children: [
                                                                        null != nr &&
                                                                            (0, r.jsx)("img", {
                                                                                src: nr.toString(),
                                                                                alt: ni,
                                                                                className: eu.ye,
                                                                            }),
                                                                        (0, r.jsx)(m.E, {
                                                                            className: 3 === a ? eu.TJ : void 0,
                                                                            color: "text-overlay-light",
                                                                            variant: "body-md/medium",
                                                                            lineClamp: 1,
                                                                            children: es.name,
                                                                        }),
                                                                    ],
                                                                })
                                                              : (0, r.jsx)(ep, {}),
                                                      ],
                                                  }),
                                                  (0, r.jsx)("div", { className: eu.iQ, children: nv }),
                                              ],
                                          }),
                                  }),
                                  (0, r.jsx)("div", {
                                      className: eu.li,
                                      children: (0, r.jsxs)(v.e, {
                                          wrap: !1,
                                          fullWidth: !0,
                                          children: [
                                              eP || eF
                                                  ? nC
                                                  : (0, r.jsx)(j.m, {
                                                        text: ec.intl.string(ec.t.IqlPbQ),
                                                        children: (0, r.jsx)(f.$, {
                                                            variant: "primary",
                                                            onClick: nh,
                                                            text: ec.intl.string(ec.t.KLBTgF),
                                                            minWidth: 0,
                                                            fullWidth: !0,
                                                            tabIndex: er,
                                                        }),
                                                    }),
                                              !eP &&
                                                  (0, r.jsx)(ee.A, {
                                                      tabIndex: er,
                                                      tooltipAriaHidden: 3 === a,
                                                      onGift: (e) => {
                                                          (e.stopPropagation(),
                                                              nt(eC.bB.GIFT_BUTTON),
                                                              (0, Q.a)(
                                                                  es,
                                                                  { isGift: !0 },
                                                                  {
                                                                      analyticsLocations: [
                                                                          ...eL,
                                                                          N.A.SLAYER_STOREFRONT_CARD_GIFT_BUTTON,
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
    return ng ? (0, r.jsxs)("div", { className: eu.ur, children: [nj, ny] }) : ny;
}
