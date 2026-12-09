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
    p = i(736653),
    h = i(793574),
    f = i(688810),
    N = i(927578),
    A = i(580630),
    j = i(515981),
    b = i(423814),
    E = i(77528),
    T = i(511484),
    I = i(795269);
i(321073);
var C = i(325499),
    v = i(914313),
    R = i(773669),
    _ = i(975571),
    y = i(398523),
    P = i(881373),
    S = i(483566),
    D = i(682901),
    M = i(652215),
    O = i(577090),
    U = i(107540),
    L = i(792996),
    k = i(873909),
    w = i(336506),
    G = i(55647),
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
                  (0, s.jsx)(o.A, { children: L.intl.string(L.t["tq+6t/"]) }),
              ],
          })
        : (0, s.jsxs)(s.Fragment, {
              children: [
                  (0, s.jsx)(d.XSmallBoldIcon, { size: "xs", color: r.A.colors.TEXT_STRONG, "aria-hidden": !0 }),
                  (0, s.jsx)(o.A, { children: L.intl.string(L.t.l4qZrp) }),
              ],
          });
}
function F(e) {
    let { label: t, tier0ColumnData: i, tier2ColumnData: n } = e;
    return (0, s.jsxs)("tr", {
        className: l()(G.nM, G.WQ),
        children: [
            (0, s.jsx)("th", {
                scope: "row",
                className: G.nx,
                children: (0, s.jsx)(u.E, { variant: "body-md/medium", children: t }),
            }),
            (0, s.jsx)("td", {
                className: G.Hn,
                children:
                    null != i.text
                        ? (0, s.jsx)(j.I, {
                              showBadge: !0 === i.showBetaBadge,
                              children: (0, s.jsx)(u.E, { variant: "body-md/medium", children: i.text }),
                          })
                        : (0, s.jsx)(H, { includes: !!i.includes }),
            }),
            (0, s.jsx)("td", {
                className: G.Hn,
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
                className: l()(G.nM, G.Gf),
                children: (0, s.jsxs)("td", {
                    className: G.nx,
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
        n = t === D.PremiumTypes.TIER_0 ? L.intl.string(L.t.tUbSDK) : L.intl.string(L.t.Ipxkog);
    return (0, s.jsxs)("div", {
        className: G.nn,
        children: [
            (0, s.jsxs)("div", {
                className: G.KS,
                children: [
                    (0, s.jsx)(x.NitroWheelIcon, { size: "refresh_sm", colorClass: G.oG }),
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
            className: G.U1,
            children: [
                (0, s.jsx)("th", {
                    scope: "col",
                    className: G.Cr,
                    children: (0, s.jsx)(m.D, { variant: "heading-xl/semibold", children: L.intl.string(L.t.ED4UVD) }),
                }),
                (0, s.jsx)("th", {
                    scope: "col",
                    className: G.Hn,
                    children: (0, s.jsx)(W, {
                        premiumType: D.PremiumTypes.TIER_0,
                        priceString: c((0, A.$g)(t.amount, t.currency)),
                    }),
                }),
                (0, s.jsx)("th", {
                    scope: "col",
                    className: G.Hn,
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
        u = (0, p.Ay)(),
        x = d && (0, g.q)(u),
        { analyticsLocations: j } = (0, f.Ay)(h.A.PREMIUM_MARKETING_PLAN_COMPARISON),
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
                t = (0, S.Z)("useGetPlanComparisonTableRowsApplicationHome", { showEclairUploadLimit: !0 }),
                i = [
                    {
                        id: 10,
                        label: L.intl.string(L.t["svn/YX"]),
                        tier0ColumnData: { includes: !0 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 7,
                        label: L.intl.string(L.t.ID5B6Z),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 13,
                        label: L.intl.string(L.t["PBUrx/"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 22,
                        label: L.intl.string(k.default["86GtGH"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                ],
                s = null,
                n = [],
                { shouldShowBonusOrbsUX: a, multiplier: l } = (0, v.lk)(O.rE.NITRO_HOME_MARKETING),
                { enabled: r } = y.A.useConfig({ location: "useGetV2PlanComparisonTableRowsApplicationHome" }),
                { functionalityEnabled: c } = (0, P.YS)({ location: "useGetV2PlanComparisonTableRowsApplicationHome" });
            return (
                e &&
                    ((s = {
                        id: 23,
                        title: L.intl.string(L.t.NG1e6l),
                        subtitle: L.intl.format(w.default.uJcbMv, {
                            termsLink: _.A.getArticleURL(M.MVz.NITRO_2_POINT_0),
                        }),
                        rows: [
                            {
                                id: 24,
                                label: L.intl.string(w.default.OpOEmk),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    }),
                    r &&
                        s.rows.push({
                            id: 25,
                            label: L.intl.string(w.default.Q0A42h),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    c &&
                        s.rows.push({
                            id: 26,
                            label: L.intl.string(U.default["gc2sa/"]),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    a &&
                        n.push({
                            id: 27,
                            label: L.intl.formatToPlainString(L.t.Uhemob, { bonusOrbMultiplier: l }),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        })),
                [
                    ...(null != s ? [s] : []),
                    { id: 17, title: L.intl.string(L.t.Ij3Zmv), rows: i },
                    {
                        id: 18,
                        title: L.intl.string(L.t.Wme3nX),
                        rows: [
                            {
                                id: 0,
                                label: L.intl.string(L.t.LrUABv),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 1,
                                label: L.intl.string(L.t.DmfiwT),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 2,
                                label: L.intl.string(L.t.Uukj4o),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 12,
                                label: L.intl.string(L.t.NIKDqG),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 9,
                                label: L.intl.string(L.t["5OAKhw"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    },
                    {
                        id: 19,
                        title: L.intl.string(L.t["6b3ydG"]),
                        rows: [
                            {
                                id: 4,
                                label: L.intl.string(L.t["ufhQC+"]),
                                tier0ColumnData: {
                                    text: (0, N.EJ)(D.PremiumTypes.TIER_0, { isEclairUploadLimitRaised: t }),
                                    showBetaBadge: t,
                                },
                                tier2ColumnData: { text: (0, N.EJ)(D.PremiumTypes.TIER_2) },
                            },
                            {
                                id: 11,
                                label: L.intl.string(L.t.qQxxVc),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 3,
                                label: L.intl.string(L.t["9kRJS8"]),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 21,
                                label: L.intl.string(L.t["5BJqNF"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 5,
                                label: L.intl.string(L.t.VwxlMw),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 6,
                                label: L.intl.formatToPlainString(L.t.nyhDpw, {
                                    numBoosts: 2,
                                    percentageOff: (0, A.l9)(R.default.locale, 0.3),
                                }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 16,
                                label: L.intl.string(L.t["93xPy3"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 8,
                                label: L.intl.string(L.t.IzrZHz),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 20,
                                label: L.intl.string(L.t.Rj1Qys),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            ...n,
                            {
                                id: 15,
                                label: L.intl.formatToPlainString(L.t["8crdzJ"], { maxChars: 4e3 }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 14,
                                label: L.intl.string(L.t["il8+nC"]),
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
        let e = null != H ? L.intl.string(L.t.IBYG5U) : L.intl.string(L.t.TR2B4T);
        t = (0, s.jsx)(I.R, { disableGradient: x, className: l()(G.Io, { [G.SP]: !x, [G.u8]: x }), text: e });
    }
    let $ = F === D.pe.TIER_0 || c === D.PremiumTypes.TIER_0;
    return (0, s.jsx)(f.f5, {
        value: j,
        children: (0, s.jsxs)("div", {
            className: l()(G.zr, i, { [G.W0]: d }),
            children: [
                (0, s.jsx)(m.D, {
                    className: G.Qw,
                    variant: d ? "heading-lg/semibold" : "nitro-md",
                    color: "text-strong",
                    children: a ?? L.intl.string(L.t.DbPgAd),
                }),
                (0, s.jsxs)("div", {
                    className: G.wY,
                    children: [
                        (0, s.jsxs)("div", {
                            className: l()(G.fO, { [G.Vd]: $, [G.hA]: !$ }),
                            children: [
                                !$ && t,
                                (0, s.jsx)("div", { className: G.xQ }),
                                (0, s.jsx)("div", {
                                    className: G.wN,
                                    children: x
                                        ? (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)("div", { className: G._5 }),
                                                  (0, s.jsx)("div", { className: G.Db }),
                                              ],
                                          })
                                        : (0, s.jsxs)(s.Fragment, {
                                              children: [
                                                  (0, s.jsx)("img", { src: B, alt: "", className: G.kQ }),
                                                  (0, s.jsx)("img", {
                                                      src: "/assets/6162a665edda48d4.svg",
                                                      alt: "",
                                                      className: G.kQ,
                                                  }),
                                              ],
                                          }),
                                }),
                            ],
                        }),
                        (0, s.jsxs)("table", {
                            className: G.tp,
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
