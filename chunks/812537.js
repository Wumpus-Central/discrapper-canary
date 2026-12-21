i.d(t, { A: () => K });
var n = i(477900),
    s = i(582128),
    a = i(503698),
    l = i.n(a),
    r = i(646514),
    c = i(820081),
    o = i(140735),
    d = i(401432),
    u = i(834730),
    m = i(534514),
    g = i(403581),
    x = i(366010),
    h = i(736653),
    f = i(793574),
    p = i(688810),
    N = i(927578),
    A = i(580630),
    b = i(515981),
    j = i(423814),
    E = i(77528),
    C = i(511484),
    T = i(795269);
i(321073);
var I = i(325499),
    R = i(914313),
    v = i(773669),
    _ = i(975571),
    y = i(398523),
    P = i(881373),
    S = i(483566),
    D = i(682901),
    M = i(652215),
    O = i(577090),
    k = i(465784),
    U = i(146587),
    L = i(963545),
    w = i(351078),
    G = i(55647),
    B = i(202600);
function H(e) {
    let { includes: t } = e;
    return t
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(c.CheckmarkSmallBoldIcon, {
                      size: "sm",
                      color: r.A.colors.TEXT_STRONG,
                      "aria-hidden": !0,
                  }),
                  (0, n.jsx)(o.A, { children: U.intl.string(U.t["tq+6t/"]) }),
              ],
          })
        : (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(d.XSmallBoldIcon, { size: "xs", color: r.A.colors.TEXT_STRONG, "aria-hidden": !0 }),
                  (0, n.jsx)(o.A, { children: U.intl.string(U.t.l4qZrp) }),
              ],
          });
}
function V(e) {
    let { label: t, tier0ColumnData: i, tier2ColumnData: s } = e;
    return (0, n.jsxs)("tr", {
        className: l()(G.nM, G.WQ),
        children: [
            (0, n.jsx)("th", {
                scope: "row",
                className: G.nx,
                children: (0, n.jsx)(u.E, { variant: "body-md/medium", children: t }),
            }),
            (0, n.jsx)("td", {
                className: G.Hn,
                children:
                    null != i.text
                        ? (0, n.jsx)(b.I, {
                              showBadge: !0 === i.showBetaBadge,
                              children: (0, n.jsx)(u.E, { variant: "body-md/medium", children: i.text }),
                          })
                        : (0, n.jsx)(H, { includes: !!i.includes }),
            }),
            (0, n.jsx)("td", {
                className: G.Hn,
                children:
                    null != s.text
                        ? (0, n.jsx)(u.E, { variant: "body-md/medium", children: s.text })
                        : (0, n.jsx)(H, { includes: !!s.includes }),
            }),
        ],
    });
}
function F(e) {
    let { title: t, subtitle: i, rows: s } = e;
    return (0, n.jsxs)("tbody", {
        children: [
            (0, n.jsx)("tr", {
                className: l()(G.nM, G.Gf),
                children: (0, n.jsxs)("td", {
                    className: G.nx,
                    colSpan: 3,
                    children: [
                        (0, n.jsx)(m.D, { variant: "heading-lg/semibold", children: t }),
                        null != i && (0, n.jsx)(u.E, { variant: "body-xs/medium", children: i }),
                    ],
                }),
            }),
            s.map((e) => (0, n.jsx)(V, { ...e }, e.id)),
        ],
    });
}
function W(e) {
    let { premiumType: t, priceString: i } = e,
        s = t === D.PremiumTypes.TIER_0 ? U.intl.string(U.t.tUbSDK) : U.intl.string(U.t.Ipxkog);
    return (0, n.jsxs)("div", {
        className: G.nn,
        children: [
            (0, n.jsxs)("div", {
                className: G.KS,
                children: [
                    (0, n.jsx)(g.NitroWheelIcon, { size: "refresh_sm", colorClass: G.oG }),
                    (0, n.jsx)(m.D, { variant: "heading-xs/semibold", children: s }),
                ],
            }),
            (0, n.jsx)(m.D, { variant: "heading-xs/semibold", children: i }),
        ],
    });
}
function z(e) {
    let {
            tier0Price: t,
            tier2Price: i,
            shouldUseDiscountPrice: s,
            tier2DiscountedPriceString: a,
            showMonthlyInterval: l,
        } = e,
        r = s ? a : (0, A.$g)(i.amount, i.currency);
    function c(e) {
        return l ? `${e}/${(0, N.FJ)(D.WT.MONTH)}` : e;
    }
    return (0, n.jsx)("thead", {
        children: (0, n.jsxs)("tr", {
            className: G.U1,
            children: [
                (0, n.jsx)("th", {
                    scope: "col",
                    className: G.Cr,
                    children: (0, n.jsx)(m.D, { variant: "heading-xl/semibold", children: U.intl.string(U.t.ED4UVD) }),
                }),
                (0, n.jsx)("th", {
                    scope: "col",
                    className: G.Hn,
                    children: (0, n.jsx)(W, {
                        premiumType: D.PremiumTypes.TIER_0,
                        priceString: c((0, A.$g)(t.amount, t.currency)),
                    }),
                }),
                (0, n.jsx)("th", {
                    scope: "col",
                    className: G.Hn,
                    children: (0, n.jsx)(W, { premiumType: D.PremiumTypes.TIER_2, priceString: s ? r : c(r) }),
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
            innerRef: d,
        } = e,
        u = "settings" === o,
        g = (0, h.Ay)(),
        b = u && (0, x.q)(g),
        { analyticsLocations: H } = (0, p.Ay)(f.A.PREMIUM_MARKETING_PLAN_COMPARISON),
        V = (0, E.V)(),
        W = V?.subscriptionTrial?.skuId,
        K = (0, j.O)(),
        X = (0, C.YJ)(K),
        Y = null != K && (0, C.U9)(K, D.pe.TIER_2) && X === D.gD.PREMIUM_MONTH_TIER_2,
        q = (0, C.N1)(X),
        Z = null != q ? `${q}/${(0, N.FJ)(D.WT.MONTH)}` : "",
        J = (0, N.JM)(D.gD.PREMIUM_MONTH_TIER_0),
        Q = (0, N.JM)(D.gD.PREMIUM_MONTH_TIER_2),
        $ = (function () {
            let e = (0, I.b)("premium_marketing_comparison"),
                t = (0, S.Z)("useGetPlanComparisonTableRowsApplicationHome", { showEclairUploadLimit: !0 }),
                i = [
                    {
                        id: 10,
                        label: U.intl.string(U.t["svn/YX"]),
                        tier0ColumnData: { includes: !0 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 7,
                        label: U.intl.string(U.t.ID5B6Z),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 13,
                        label: U.intl.string(U.t["PBUrx/"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                    {
                        id: 22,
                        label: U.intl.string(L.default["86GtGH"]),
                        tier0ColumnData: { includes: !1 },
                        tier2ColumnData: { includes: !0 },
                    },
                ],
                n = null,
                s = [],
                { shouldShowBonusOrbsUX: a, multiplier: l } = (0, R.lk)(O.rE.NITRO_HOME_MARKETING),
                { enabled: r } = y.A.useConfig({ location: "useGetV2PlanComparisonTableRowsApplicationHome" }),
                { functionalityEnabled: c } = (0, P.YS)({ location: "useGetV2PlanComparisonTableRowsApplicationHome" });
            return (
                e &&
                    ((n = {
                        id: 23,
                        title: U.intl.string(U.t.NG1e6l),
                        subtitle: U.intl.format(w.default.uJcbMv, {
                            termsLink: _.A.getArticleURL(M.MVz.NITRO_2_POINT_0),
                        }),
                        rows: [
                            {
                                id: 24,
                                label: U.intl.string(w.default.OpOEmk),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    }),
                    r &&
                        n.rows.push({
                            id: 25,
                            label: U.intl.string(w.default.Q0A42h),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    c &&
                        n.rows.push({
                            id: 26,
                            label: U.intl.string(k.default["gc2sa/"]),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        }),
                    a &&
                        s.push({
                            id: 27,
                            label: U.intl.formatToPlainString(U.t.Uhemob, { bonusOrbMultiplier: l }),
                            tier0ColumnData: { includes: !1 },
                            tier2ColumnData: { includes: !0 },
                        })),
                [
                    ...(null != n ? [n] : []),
                    { id: 17, title: U.intl.string(U.t.Ij3Zmv), rows: i },
                    {
                        id: 18,
                        title: U.intl.string(U.t.Wme3nX),
                        rows: [
                            {
                                id: 0,
                                label: U.intl.string(U.t.LrUABv),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 1,
                                label: U.intl.string(U.t.DmfiwT),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 2,
                                label: U.intl.string(U.t.Uukj4o),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 12,
                                label: U.intl.string(U.t.NIKDqG),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 9,
                                label: U.intl.string(U.t["5OAKhw"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                        ],
                    },
                    {
                        id: 19,
                        title: U.intl.string(U.t["6b3ydG"]),
                        rows: [
                            {
                                id: 4,
                                label: U.intl.string(U.t["ufhQC+"]),
                                tier0ColumnData: {
                                    text: (0, N.EJ)(D.PremiumTypes.TIER_0, { isEclairUploadLimitRaised: t }),
                                    showBetaBadge: t,
                                },
                                tier2ColumnData: { text: (0, N.EJ)(D.PremiumTypes.TIER_2) },
                            },
                            {
                                id: 11,
                                label: U.intl.string(U.t.qQxxVc),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 3,
                                label: U.intl.string(U.t["9kRJS8"]),
                                tier0ColumnData: { includes: !0 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 21,
                                label: U.intl.string(U.t["5BJqNF"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 5,
                                label: U.intl.string(U.t.VwxlMw),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 6,
                                label: U.intl.formatToPlainString(U.t.nyhDpw, {
                                    numBoosts: 2,
                                    percentageOff: (0, A.l9)(v.default.locale, 0.3),
                                }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 16,
                                label: U.intl.string(U.t["93xPy3"]),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 8,
                                label: U.intl.string(U.t.IzrZHz),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 20,
                                label: U.intl.string(U.t.Rj1Qys),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            ...s,
                            {
                                id: 15,
                                label: U.intl.formatToPlainString(U.t["8crdzJ"], { maxChars: 4e3 }),
                                tier0ColumnData: { includes: !1 },
                                tier2ColumnData: { includes: !0 },
                            },
                            {
                                id: 14,
                                label: U.intl.string(U.t["il8+nC"]),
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
        let e = null != V ? U.intl.string(U.t.IBYG5U) : U.intl.string(U.t.TR2B4T);
        t = (0, n.jsx)(T.R, { disableGradient: b, className: l()(G.Io, { [G.SP]: !b, [G.u8]: b }), text: e });
    }
    let ee = W === D.pe.TIER_0 || c === D.PremiumTypes.TIER_0;
    return (0, n.jsx)(p.f5, {
        value: H,
        children: (0, n.jsxs)("div", {
            ref: d,
            className: l()(G.zr, i, { [G.W0]: u }),
            children: [
                (0, n.jsx)(m.D, {
                    className: G.Qw,
                    variant: u ? "heading-lg/semibold" : "nitro-md",
                    color: "text-strong",
                    children: a ?? U.intl.string(U.t.DbPgAd),
                }),
                (0, n.jsxs)("div", {
                    className: G.wY,
                    children: [
                        (0, n.jsxs)("div", {
                            className: l()(G.fO, { [G.Vd]: ee, [G.hA]: !ee }),
                            children: [
                                !ee && t,
                                (0, n.jsx)("div", { className: G.xQ }),
                                (0, n.jsx)("div", {
                                    className: G.wN,
                                    children: b
                                        ? (0, n.jsxs)(n.Fragment, {
                                              children: [
                                                  (0, n.jsx)("div", { className: G._5 }),
                                                  (0, n.jsx)("div", { className: G.Db }),
                                              ],
                                          })
                                        : (0, n.jsxs)(n.Fragment, {
                                              children: [
                                                  (0, n.jsx)("img", { src: B, alt: "", className: G.kQ }),
                                                  (0, n.jsx)("img", {
                                                      src: "/assets/6162a665edda48d4.svg",
                                                      alt: "",
                                                      className: G.kQ,
                                                  }),
                                              ],
                                          }),
                                }),
                            ],
                        }),
                        (0, n.jsxs)("table", {
                            className: G.tp,
                            children: [
                                (0, n.jsx)(z, {
                                    tier0Price: J,
                                    tier2Price: Q,
                                    shouldUseDiscountPrice: Y,
                                    tier2DiscountedPriceString: Z,
                                    showMonthlyInterval: u,
                                }),
                                $.map((e) => (0, s.createElement)(F, { ...e, key: e.id })),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
};
