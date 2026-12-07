i.d(t, { A: () => K });
var s = i(477900),
    n = i(582128),
    a = i(503698),
    l = i.n(a),
    r = i(646514),
    c = i(820081),
    o = i(140735),
    d = i(401432),
    u = i(834730),
    m = i(534514),
    x = i(403581),
    g = i(366010),
    h = i(736653),
    p = i(793574),
    f = i(688810),
    N = i(448645),
    A = i(580630),
    j = i(515981),
    b = i(423814),
    E = i(77528),
    T = i(511484),
    I = i(795269);
i(321073);
var C = i(325499),
    R = i(914313),
    v = i(773669),
    _ = i(975571),
    y = i(398523),
    S = i(881373),
    P = i(483566),
    D = i(682901),
    M = i(652215),
    O = i(221596),
    U = i(107540),
    k = i(792996),
    L = i(873909),
    G = i(336506),
    w = i(55647),
    B = i(202600);
function H(e) {
    let { includes: t } = e;
    return t
        ? (0, s.jsxs)(s.Fragment, {
              children: [
                  (0, s.jsx)(c.CheckmarkSmallBoldIcon, {
                      size: "sm",
                      color: r.A.colors.TEXT_STRONG,
                      "aria-hidden": !0,
                  }),
                  (0, s.jsx)(o.A, { children: k.intl.string(k.t["tq+6t/"]) }),
              ],
          })
        : (0, s.jsxs)(s.Fragment, {
              children: [
                  (0, s.jsx)(d.XSmallBoldIcon, { size: "xs", color: r.A.colors.TEXT_STRONG, "aria-hidden": !0 }),
                  (0, s.jsx)(o.A, { children: k.intl.string(k.t.l4qZrp) }),
              ],
          });
}
function F(e) {
    let { label: t, tier0ColumnData: i, tier2ColumnData: n } = e;
    return (0, s.jsxs)("tr", {
        className: l()(w.nM, w.WQ),
        children: [
            (0, s.jsx)("th", {
                scope: "row",
                className: w.nx,
                children: (0, s.jsx)(u.E, { variant: "body-md/medium", children: t }),
            }),
            (0, s.jsx)("td", {
                className: w.Hn,
                children:
                    null != i.text
                        ? (0, s.jsx)(j.I, {
                              showBadge: !0 === i.showBetaBadge,
                              children: (0, s.jsx)(u.E, { variant: "body-md/medium", children: i.text }),
                          })
                        : (0, s.jsx)(H, { includes: !!i.includes }),
            }),
            (0, s.jsx)("td", {
                className: w.Hn,
                children:
                    null != n.text
                        ? (0, s.jsx)(u.E, { variant: "body-md/medium", children: n.text })
                        : (0, s.jsx)(H, { includes: !!n.includes }),
            }),
        ],
    });
}
function V(e) {
    let { title: t, subtitle: i, rows: n } = e;
    return (0, s.jsxs)("tbody", {
        children: [
            (0, s.jsx)("tr", {
                className: l()(w.nM, w.Gf),
                children: (0, s.jsxs)("td", {
                    className: w.nx,
                    colSpan: 3,
                    children: [
                        (0, s.jsx)(m.D, { variant: "heading-lg/semibold", children: t }),
                        null != i && (0, s.jsx)(u.E, { variant: "body-xs/medium", children: i }),
                    ],
                }),
            }),
            n.map((e) => (0, s.jsx)(F, { ...e }, e.id)),
        ],
    });
}
function W(e) {
    let { premiumType: t, priceString: i } = e,
        n = t === D.PremiumTypes.TIER_0 ? k.intl.string(k.t.tUbSDK) : k.intl.string(k.t.Ipxkog);
    return (0, s.jsxs)("div", {
        className: w.nn,
        children: [
            (0, s.jsxs)("div", {
                className: w.KS,
                children: [
                    (0, s.jsx)(x.NitroWheelIcon, { size: "refresh_sm", colorClass: w.oG }),
                    (0, s.jsx)(m.D, { variant: "heading-xs/semibold", children: n }),
                ],
            }),
            (0, s.jsx)(m.D, { variant: "heading-xs/semibold", children: i }),
        ],
    });
}
function z(e) {
    let {
            tier0Price: t,
            tier2Price: i,
            shouldUseDiscountPrice: n,
            tier2DiscountedPriceString: a,
            showMonthlyInterval: l,
        } = e,
        r = n ? a : (0, A.$g)(i.amount, i.currency);
    function c(e) {
        return l ? `${e}/${(0, N.FJ)(D.WT.MONTH)}` : e;
    }
    return (0, s.jsx)("thead", {
        children: (0, s.jsxs)("tr", {
            className: w.U1,
            children: [
                (0, s.jsx)("th", {
                    scope: "col",
                    className: w.Cr,
                    children: (0, s.jsx)(m.D, { variant: "heading-xl/semibold", children: k.intl.string(k.t.ED4UVD) }),
                }),
                (0, s.jsx)("th", {
                    scope: "col",
                    className: w.Hn,
                    children: (0, s.jsx)(W, {
                        premiumType: D.PremiumTypes.TIER_0,
                        priceString: c((0, A.$g)(t.amount, t.currency)),
                    }),
                }),
                (0, s.jsx)("th", {
                    scope: "col",
                    className: w.Hn,
                    children: (0, s.jsx)(W, { premiumType: D.PremiumTypes.TIER_2, priceString: n ? r : c(r) }),
                }),
            ],
        }),
    });
}
let K = function (e) {
    let t,
        {
            className: i,
            headingOverride: a,
            hidePill: r = !1,
            selectedPlanTier: c = D.PremiumTypes.TIER_2,
            variant: o = "default",
        } = e,
        d = "settings" === o,
        u = (0, h.Ay)(),
        x = d && (0, g.q)(u),
        { analyticsLocations: j } = (0, f.Ay)(p.A.PREMIUM_MARKETING_PLAN_COMPARISON),
        H = (0, E.V)(),
        F = H?.subscriptionTrial?.skuId,
        W = (0, b.O)(),
        K = (0, T.YJ)(W),
        Y = null != W && (0, T.U9)(W, D.pe.TIER_2) && K === D.gD.PREMIUM_MONTH_TIER_2,
        X = (0, T.N1)(K),
        Z = null != X ? `${X}/${(0, N.FJ)(D.WT.MONTH)}` : "",
        q = (0, N.JM)(D.gD.PREMIUM_MONTH_TIER_0),
        J = (0, N.JM)(D.gD.PREMIUM_MONTH_TIER_2),
        Q = (function () {
            let e = (0, C.b)("premium_marketing_comparison"),
                t = (0, P.Z)("useGetPlanComparisonTableRowsApplicationHome", { showEclairUploadLimit: !0 }),
                i = [
                    {
                        id: 10,
                        label: k.intl.string(k.t["svn/YX"]),
                        tier0ColumnData: { includes: !0 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 7,
                        label: k.intl.string(k.t.ID5B6Z),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 13,
                        label: k.intl.string(k.t["PBUrx/"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 22,
                        label: k.intl.string(L.default["86GtGH"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                ],
                s = null,
                n = [],
                { shouldShowBonusOrbsUX: a, multiplier: l } = (0, R.lk)(O.rE.NITRO_HOME_MARKETING),
                { enabled: r } = y.A.useConfig({ location: "useGetV2PlanComparisonTableRowsApplicationHome" }),
                { functionalityEnabled: c } = (0, S.YS)({ location: "useGetV2PlanComparisonTableRowsApplicationHome" });
            return (
                e &&
                    ((s = {
                        id: 23,
                        title: k.intl.string(k.t.NG1e6l),
                        subtitle: k.intl.format(G.default.uJcbMv, {
                            termsLink: _.A.getArticleURL(M.MVz.NITRO_2_POINT_0),
                        }),
                        rows: [
                            {
                                id: 24,
                                label: k.intl.string(G.default.OpOEmk),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    }),
                    r &&
                        s.rows.push({
                            id: 25,
                            label: k.intl.string(G.default.Q0A42h),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    c &&
                        s.rows.push({
                            id: 26,
                            label: k.intl.string(U.default["gc2sa/"]),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    a &&
                        n.push({
                            id: 27,
                            label: k.intl.formatToPlainString(k.t.Uhemob, { bonusOrbMultiplier: l }),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        })),
                [
                    ...(null != s ? [s] : []),
                    { id: 17, title: k.intl.string(k.t.Ij3Zmv), rows: i },
                    {
                        id: 18,
                        title: k.intl.string(k.t.Wme3nX),
                        rows: [
                            {
                                id: 0,
                                label: k.intl.string(k.t.LrUABv),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 1,
                                label: k.intl.string(k.t.DmfiwT),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 2,
                                label: k.intl.string(k.t.Uukj4o),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 12,
                                label: k.intl.string(k.t.NIKDqG),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 9,
                                label: k.intl.string(k.t["5OAKhw"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    },
                    {
                        id: 19,
                        title: k.intl.string(k.t["6b3ydG"]),
                        rows: [
                            {
                                id: 4,
                                label: k.intl.string(k.t["ufhQC+"]),
                                tier0ColumnData: {
                                    text: (0, N.EJ)(D.PremiumTypes.TIER_0, { isEclairUploadLimitRaised: t }),
                                    showBetaBadge: t,
                                },
                                tier2ColumnData: { text: (0, N.EJ)(D.PremiumTypes.TIER_2) },
                            },
                            {
                                id: 11,
                                label: k.intl.string(k.t.qQxxVc),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 3,
                                label: k.intl.string(k.t["9kRJS8"]),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 21,
                                label: k.intl.string(k.t["5BJqNF"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 5,
                                label: k.intl.string(k.t.VwxlMw),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 6,
                                label: k.intl.formatToPlainString(k.t.nyhDpw, {
                                    numBoosts: 2,
                                    percentageOff: (0, A.l9)(v.default.locale, 0.3),
                                }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 16,
                                label: k.intl.string(k.t["93xPy3"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 8,
                                label: k.intl.string(k.t.IzrZHz),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 20,
                                label: k.intl.string(k.t.Rj1Qys),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            ...n,
                            {
                                id: 15,
                                label: k.intl.formatToPlainString(k.t["8crdzJ"], { maxChars: 4e3 }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 14,
                                label: k.intl.string(k.t["il8+nC"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    },
                ]
            );
        })();
    if (r) t = null;
    else {
        let e = null != H ? k.intl.string(k.t.IBYG5U) : k.intl.string(k.t.TR2B4T);
        t = (0, s.jsx)(I.R, { disableGradient: x, className: l()(w.Io, { [w.SP]: !x, [w.u8]: x }), text: e });
    }
    let $ = F === D.pe.TIER_0 || c === D.PremiumTypes.TIER_0;
    return (0, s.jsx)(f.f5, {
        value: j,
        children: (0, s.jsxs)("div", {
            className: l()(w.zr, i, { [w.W0]: d }),
            children: [
                (0, s.jsx)(m.D, {
                    className: w.Qw,
                    variant: d ? "heading-lg/semibold" : "nitro-md",
                    color: "text-strong",
                    children: a ?? k.intl.string(k.t.DbPgAd),
                }),
                (0, s.jsxs)("div", {
                    className: w.wY,
                    children: [
                        (0, s.jsxs)("div", {
                            className: l()(w.fO, { [w.Vd]: $, [w.hA]: !$ }),
                            children: [
                                !$ && t,
                                (0, s.jsx)("div", { className: w.xQ }),
                                (0, s.jsx)("div", {
                                    className: w.wN,
                                    children: x
                                        ? (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)("div", { className: w._5 }),
                                                  (0, s.jsx)("div", { className: w.Db }),
                                              ],
                                          })
                                        : (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)("img", { src: B, alt: "", className: w.kQ }),
                                                  (0, s.jsx)("img", {
                                                      src: "/assets/6162a665edda48d4.svg",
                                                      alt: "",
                                                      className: w.kQ,
                                                  }),
                                              ],
                                          }),
                                }),
                            ],
                        }),
                        (0, s.jsxs)("table", {
                            className: w.tp,
                            children: [
                                (0, s.jsx)(z, {
                                    tier0Price: q,
                                    tier2Price: J,
                                    shouldUseDiscountPrice: Y,
                                    tier2DiscountedPriceString: Z,
                                    showMonthlyInterval: d,
                                }),
                                Q.map((e) => (0, n.createElement)(V, { ...e, key: e.id })),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
};
