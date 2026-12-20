(i.d(t, { A: () => ea }), i(321073));
var n = i(477900),
    s = i(582128),
    a = i(503698),
    l = i.n(a),
    r = i(855986),
    c = i(462887),
    o = i(862482),
    d = i(534514),
    u = i(736653),
    m = i(793574),
    g = i(688810),
    x = i(531260),
    h = i(160946),
    f = i(287809),
    p = i(166403),
    N = i(927578),
    A = i(89366),
    b = i(423814),
    j = i(77528),
    E = i(331322),
    C = i(805251),
    T = i(834730),
    I = i(76573),
    R = i(728666),
    v = i(427262),
    _ = i(622017),
    y = i(113090),
    P = i(88001),
    S = i(316898),
    D = i(146587);
let M = function (e, t) {
    let i,
        n = (function () {
            let { useCachedData: e = !0, fetch: t = !0 } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                { premiumGroupMembership: i } = (0, y.A)({ useCachedData: e, fetch: t }),
                { premiumGroupMembers: n } = (0, _.A)(i?.subscriptionId ?? null, { useCachedData: e, fetch: t });
            return n?.primary != null ? (0, v.$3)(n?.primary) : null;
        })({ useCachedData: !0, fetch: e === I.qT.MEMBER }),
        s = (0, r.bG)([p.A], () => p.A.getPremiumGroupSubscription());
    return e === I.qT.UNSPECIFIED
        ? null
        : {
              subheaderString:
                  null ==
                  (i =
                      e === I.qT.PRIMARY
                          ? (0, R.bV)(s, { withIntervals: !0 })
                          : null == n
                            ? null
                            : D.intl.format(S.default.Nu9LNm, { primaryName: n, premiumGroupProductName: (0, P.DP)() }))
                      ? "..."
                      : i,
              bodyString:
                  e === I.qT.PRIMARY
                      ? D.intl.format(S.default["+R/K74"], {
                            helpCenterLink: P.TE,
                            premiumGroupProductName: (0, P.DP)(),
                        })
                      : D.intl.format(t ? S.default["xF+upx"] : S.default.qqfnOm, { helpCenterLink: P.TE }),
          };
};
var O = i(139996);
function k(e) {
    let { className: t, premiumGroupRole: i } = e,
        s = M(i, !0);
    if (null == s) return null;
    let { subheaderString: a, bodyString: r } = s;
    return (0, n.jsxs)("div", {
        className: l()(O.kL, t),
        children: [
            (0, n.jsxs)(E.B, {
                direction: "horizontal",
                gap: 8,
                align: "center",
                className: O.wx,
                children: [
                    (0, n.jsx)(d.D, { variant: "nitro-sm", children: (0, P.DP)() }),
                    (0, n.jsx)(C.E, { type: "beta", variant: "expressive" }),
                ],
            }),
            (0, n.jsx)(T.E, { variant: "body-md/medium", className: O.m_, color: "text-default", children: a }),
            (0, n.jsx)(T.E, { variant: "body-md/medium", color: "text-default", children: r }),
        ],
    });
}
var U = i(194509),
    L = i(396375),
    w = i(511484),
    G = i(774774),
    B = i(933832),
    H = i(140735),
    V = i(789645),
    F = i(143133),
    W = i(773669),
    z = i(580630),
    K = i(515981),
    X = i(483566),
    Y = i(682901);
i(652215);
var q = i(630448),
    Z = i(518403),
    J = i(45526);
function Q(e) {
    let { text: t, badge: i, variant: s } = e;
    return (0, n.jsxs)(T.E, {
        color: "text-default",
        variant: null != s ? s : "body-sm/normal",
        children: [t, " ", i],
    });
}
function $(e) {
    let { text: t, variant: i } = e;
    return (0, n.jsx)(T.E, { color: "text-strong", variant: null != i ? i : "body-md/semibold", children: t });
}
function ee(e) {
    let { includes: t } = e;
    return t
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(B.CheckmarkLargeIcon, {
                      size: "md",
                      color: "currentColor",
                      className: J.$8,
                      "aria-hidden": !0,
                  }),
                  (0, n.jsx)(H.A, { children: D.intl.string(D.t["tq+6t/"]) }),
              ],
          })
        : (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(V.XSmallIcon, { size: "md", color: "currentColor", className: J.ut, "aria-hidden": !0 }),
                  (0, n.jsx)(H.A, { children: D.intl.string(D.t.l4qZrp) }),
              ],
          });
}
function et() {
    return (0, n.jsx)("div", {
        className: J.Wm,
        children: (0, n.jsx)(d.D, {
            className: J.uC,
            variant: "body-xs/semibold",
            children: D.intl.string(D.t["o/oRJB"]),
        }),
    });
}
function ei(e) {
    let t,
        { premiumType: i, isPremiumGroup: s } = e,
        a = (0, u.Ay)();
    if (s)
        if (i === Y.PremiumTypes.TIER_0)
            return (0, n.jsx)(d.D, { variant: "nitro-md", className: J.dW, children: D.intl.string(D.t.tUbSDK) });
        else return (0, n.jsx)(d.D, { variant: "nitro-md", className: J.dW, children: D.intl.string(D.t.Ipxkog) });
    t =
        i === Y.PremiumTypes.TIER_0
            ? (0, c.M)(a)
                ? "/assets/8b472f9ec50bc47c.png"
                : "/assets/24c4ba2719f9bbc8.png"
            : (0, c.M)(a)
              ? "/assets/3638711ae67443ff.png"
              : "/assets/a6bb84f7256073af.png";
    let l = (0, N.Dd)(i);
    return (0, n.jsx)("img", { src: t, className: J.wm, alt: l });
}
function en(e) {
    let { label: t, column1: i, column2: s } = e;
    return (0, n.jsxs)("tr", {
        className: l()(J.U1, J.YI, J.Y9),
        children: [
            (0, n.jsx)("th", { scope: "col", className: J.Cr, children: t }),
            (0, n.jsx)("th", { scope: "col", className: J.e4, children: i }),
            (0, n.jsx)("th", { scope: "col", className: l()(J.e4, J.Y9), children: s }),
        ],
    });
}
function es(e) {
    let {
        label: t,
        column1: i,
        column2: s,
        withBottomBorder: a = !0,
        withTopBorderRadius: r = !1,
        withBottomBorderRadius: c = !1,
        buttonsRow: o = !1,
        shortRow: d = !1,
    } = e;
    return (0, n.jsxs)("tr", {
        className: l()(J.nM, { [J.EE]: o, [J.Y9]: r, [J.kS]: c, [J.YI]: a, [J.vs]: d }),
        children: [
            (0, n.jsx)("th", { scope: "row", className: J.nx, children: t }),
            (0, n.jsx)("td", { className: l()(J.Hn, { [J.SD]: o }), children: i }),
            (0, n.jsx)("td", { className: l()(J.Hn, { [J.Y9]: r, [J.kS]: c, [J.SD]: o }), children: s }),
        ],
    });
}
let ea = function (e) {
    var t;
    let i,
        a,
        E,
        C,
        {
            className: T,
            hideCTAs: I = !1,
            headingOverride: R,
            hidePill: v = !1,
            selectedPlanColumnClassName: _,
            selectedPlanTier: y = Y.PremiumTypes.TIER_2,
        } = e,
        { analyticsLocations: P } = (0, g.Ay)(m.A.PREMIUM_MARKETING_PLAN_COMPARISON),
        S = (0, r.bG)([p.A], () => p.A.hasFetchedSubscriptions()),
        M = (0, h.Y)(Y.T7),
        O = (0, u.Ay)(),
        B = (0, c.q)(O),
        H = (0, r.bG)([f.default], () => f.default.getCurrentUser()),
        V = null != H && H.isPremiumWithPremiumGroup(),
        ea = (0, N.YE)(H, Y.PremiumTypes.TIER_2),
        el = (0, j.V)(),
        er = el?.subscriptionTrial?.skuId,
        ec = (0, A.Us)(),
        eo = (0, b.O)(),
        ed = (0, w.YJ)(eo),
        eu = null != eo && (0, w.U9)(eo, Y.pe.TIER_2) && ed === Y.gD.PREMIUM_MONTH_TIER_2,
        em = (0, w.N1)(ed),
        eg = null != em ? `${em}/${(0, N.FJ)(Y.WT.MONTH)}` : "",
        ex = (0, N.JM)(Y.gD.PREMIUM_MONTH_TIER_0),
        eh = (0, N.JM)(Y.gD.PREMIUM_MONTH_TIER_2),
        ef =
            ((t = (0, x.A)().fractionalState),
            (i = (0, X.Z)("useGetPlanComparisonTableRows", { showEclairUploadLimit: !0 })),
            (a = {
                0: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["09yRK3"]) }),
                    column1: (0, n.jsx)($, { text: N.Ay.formatPriceString(ex, Y.WT.MONTH) }),
                    column2: (0, n.jsx)($, { text: eu ? eg : N.Ay.formatPriceString(eh, Y.WT.MONTH) }),
                    withBottomBorder: !0,
                },
                1: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.vaDeDV) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                2: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.DmfiwT) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                3: {
                    label: (0, n.jsx)(Q, { text: D.intl.string((0, F.dU)(D.t.OuItFi, q.default.LoIHAO)) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                4: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["9kRJS8"]) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                5: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["ufhQC+"]) }),
                    column1: (0, n.jsx)(K.I, {
                        showBadge: i,
                        children: (0, n.jsx)($, {
                            text: (0, N.EJ)(Y.PremiumTypes.TIER_0, { isEclairUploadLimitRaised: i }),
                        }),
                    }),
                    column2: (0, n.jsx)($, { text: (0, N.EJ)(Y.PremiumTypes.TIER_2) }),
                },
                6: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.VwxlMw) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)($, { text: D.intl.string(D.t.XdN6KU) }),
                },
                7: {
                    label: (0, n.jsx)(Q, {
                        text: D.intl.formatToPlainString(D.t.nyhDpw, {
                            numBoosts: 2,
                            percentageOff: (0, z.l9)(W.default.locale, 0.3),
                        }),
                    }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                8: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.tFbcuM) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                9: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(Z.default["86GtGH"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                10: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["aR/zTk"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                11: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.IzrZHz) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                12: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["HwNg/Z"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                13: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["y+HHL9"]) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                14: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.qQxxVc) }),
                    column1: (0, n.jsx)(ee, { includes: !0 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                15: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.xi0NBE) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                    withBottomBorder: !0,
                },
                16: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t.MfsUHm) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                22: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["A+0H1f"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                17: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["il8+nC"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                },
                18: {
                    label: (0, n.jsx)(Q, { text: D.intl.formatToPlainString(D.t["8crdzJ"], { maxChars: 4e3 }) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                    withBottomBorder: !0,
                },
                19: {
                    label: (0, n.jsx)(d.D, {
                        className: J.__invalid_textColor,
                        variant: "display-sm",
                        children: "Make Discord Yours",
                    }),
                    column1: null,
                    column2: null,
                    withBottomBorder: !1,
                },
                20: {
                    label: (0, n.jsx)(d.D, {
                        className: J.__invalid_textColor,
                        variant: "display-sm",
                        children: "Enjoy an Upgraded Discord",
                    }),
                    column1: null,
                    column2: null,
                    withBottomBorder: !1,
                },
                21: {
                    label: (0, n.jsx)(d.D, {
                        className: J.__invalid_textColor,
                        variant: "display-sm",
                        children: "Show Up the Way You Want",
                    }),
                    column1: null,
                    column2: null,
                    withBottomBorder: !1,
                },
                23: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["93xPy3"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                    withBottomBorder: !0,
                },
                24: {
                    label: (0, n.jsx)(Q, { text: D.intl.string(D.t["5BJqNF"]) }),
                    column1: (0, n.jsx)(ee, { includes: !1 }),
                    column2: (0, n.jsx)(ee, { includes: !0 }),
                    withBottomBorder: !1,
                },
            }),
            (E = t === Y.xc.FP_ONLY),
            [
                a[0],
                a[1],
                a[2],
                a[3],
                a[4],
                a[5],
                a[6],
                ...(E ? [] : [a[7]]),
                a[8],
                a[9],
                a[10],
                a[11],
                a[12],
                ...(E ? [] : [a[13]]),
                a[14],
                a[15],
                a[16],
                a[17],
                a[18],
                a[23],
                a[24],
            ]);
    if (!S || !M) return null;
    let ep = {
        label: (0, n.jsx)(d.D, {
            className: J.__invalid_textColor,
            variant: "heading-lg/semibold",
            children: D.intl.string(D.t.ED4UVD),
        }),
        column1: (0, n.jsx)(ei, { premiumType: Y.PremiumTypes.TIER_0, isPremiumGroup: V }),
        column2: (0, n.jsx)(ei, { premiumType: Y.PremiumTypes.TIER_2, isPremiumGroup: V }),
    };
    (I
        ? ef.push({
              label: null,
              column1: null,
              column2: null,
              withBottomBorder: !1,
              withBottomBorderRadius: !0,
              buttonsRow: !1,
              shortRow: !0,
          })
        : ef.push({
              label: null,
              column1: (0, n.jsxs)(n.Fragment, {
                  children: [
                      er === Y.pe.TIER_2
                          ? (0, n.jsx)(L.A, {
                                className: J.x6,
                                subscriptionTier: Y.pe.TIER_0,
                                showIcon: !1,
                                look: o.pR.OUTLINED,
                                color: B ? o.XD.BRAND : o.XD.WHITE,
                            })
                          : (0, n.jsx)(L.A, { className: J.x6, subscriptionTier: Y.pe.TIER_0, showIcon: !1 }),
                      ec === Y.PremiumTypes.TIER_2 || null != er
                          ? null
                          : (0, n.jsx)(U.A, { className: J.x6, subscriptionTier: Y.pe.TIER_0 }),
                  ],
              }),
              column2: (0, n.jsxs)(n.Fragment, {
                  children: [
                      er === Y.pe.TIER_0
                          ? (0, n.jsx)(L.A, {
                                className: J.x6,
                                subscriptionTier: Y.pe.TIER_2,
                                showIcon: !1,
                                look: o.pR.OUTLINED,
                                color: B ? o.XD.BRAND : o.XD.WHITE,
                            })
                          : (0, n.jsx)(L.A, { className: J.x6, subscriptionTier: Y.pe.TIER_2, showIcon: !1 }),
                      ec === Y.PremiumTypes.TIER_0 || null != er
                          ? null
                          : (0, n.jsx)(U.A, { className: J.x6, subscriptionTier: Y.pe.TIER_2 }),
                  ],
              }),
              withBottomBorder: !1,
              withBottomBorderRadius: !0,
              buttonsRow: null == er,
          }),
        (C = v
            ? null
            : null != er || null != ec
              ? (0, n.jsx)(G.HU, {
                    text: null != er ? D.intl.string(D.t.IBYG5U) : D.intl.string(D.t.ce1v3V),
                    className: J.ls,
                    colorOptions:
                        er === Y.pe.TIER_0
                            ? B
                                ? G.at.PREMIUM_TIER_0_GRADIENT_FILL
                                : G.at.PREMIUM_TIER_0_WHITE_FILL
                            : B
                              ? ea
                                  ? G.at.PREMIUM_TIER_2_OLD_GRADIENT_FILL
                                  : G.at.PREMIUM_TIER_2_NEW_GRADIENT_FILL
                              : G.at.PREMIUM_TIER_2_WHITE_FILL,
                })
              : (0, n.jsx)(et, {})));
    let eN = er === Y.pe.TIER_0 || ec === Y.PremiumTypes.TIER_0 || y === Y.PremiumTypes.TIER_0;
    return (0, n.jsx)(g.f5, {
        value: P,
        children: (0, n.jsxs)("div", {
            className: l()(J.zr, T),
            "data-testid": "v2-marketing-page-comparison-table",
            children: [
                (0, n.jsx)(d.D, {
                    className: l()(J.Qw, J.__invalid_textColor),
                    variant: "heading-xxl/semibold",
                    children: R ?? D.intl.string(D.t.FIbMh9),
                }),
                V && (0, n.jsx)(k, { premiumGroupRole: H.premiumGroupRole, className: J.vg }),
                (0, n.jsxs)("div", {
                    className: J.wY,
                    children: [
                        (0, n.jsx)("div", { className: l()(_, { [J.A9]: eN, [J.ce]: !eN && !V }), children: !eN && C }),
                        (0, n.jsxs)("table", {
                            className: J.tp,
                            children: [
                                (0, n.jsx)("thead", { children: (0, n.jsx)(en, { ...ep }) }),
                                (0, n.jsx)("tbody", {
                                    children: ef.map((e, t) => (0, s.createElement)(es, { ...e, key: t })),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
};
