(n.d(t, { ThirdPartyPromotionsModal: () => eh, P: () => eR }), n(321073));
var i,
    l = n(477900),
    r = n(582128),
    a = n(855986),
    o = n(52133),
    s = n(404938),
    d = n(366010),
    c = n(331322),
    u = n(939249),
    m = n(834730),
    f = n(289873),
    g = n(403581),
    A = n(192308),
    p = n(793574),
    b = n(688810),
    C = n(413599),
    T = n(129230),
    P = n(792656),
    _ = n(264779),
    E = n(597758),
    O = n(35587),
    h = n(412260),
    R = n(852218),
    v = n(82138),
    N = n(194261),
    x = n(534514),
    I = n(251843),
    y = n(341973);
function L(e) {
    let { title: t, body: n, asset: i } = e;
    return (0, l.jsx)("div", {
        className: y.lA,
        children: (0, l.jsxs)("div", {
            className: y.LV,
            children: [
                (0, l.jsxs)("div", {
                    className: y.JN,
                    children: [
                        (0, l.jsx)("div", {
                            className: y.MC,
                            children: (0, l.jsx)(N.LockIcon, { size: "refresh_sm" }),
                        }),
                        (0, l.jsxs)("div", {
                            className: y.yO,
                            children: [
                                (0, l.jsx)(x.D, { variant: "heading-lg/semibold", color: "text-strong", children: t }),
                                (0, l.jsx)(x.D, { variant: "heading-xs/medium", color: "text-subtle", children: n }),
                            ],
                        }),
                    ],
                }),
                null != i &&
                    (0, l.jsx)("div", {
                        className: y.R4,
                        children: (0, l.jsx)(I._, {
                            src: i,
                            className: y.Ys,
                            width: 100,
                            height: 100,
                            zoomable: !1,
                            imageClassName: y.EM,
                        }),
                    }),
            ],
        }),
    });
}
var j = n(947641),
    D = n(646514),
    S = n(408278),
    M = n(624479),
    U = n(43990),
    k = n(695366),
    B = n(914410),
    w = n(5377),
    H = n(975571),
    V = n(856383),
    Y = n(652215),
    G = n(465784),
    W = n(146587);
function K() {
    let e = (0, w.N5)(),
        t = (0, w.P6)();
    return (0, l.jsxs)("div", {
        className: `${y.G9} ${y.sQ}`,
        children: [
            (0, l.jsx)(m.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: y.kT,
                children: W.intl.format(G.default["65EEvD"], { days: t }),
            }),
            (0, l.jsx)(B.Ay, {
                progress: e,
                variant: B.qP.UNSET,
                override: { default: { gradientStart: "var(--illo-blue-70)", gradientEnd: "var(--illo-blue-10)" } },
            }),
        ],
    });
}
function F(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: y.oP, children: (0, l.jsx)("div", { className: y.t0, children: t }) });
}
let X = (e) => {
    let { recurrence: t, analyticsLocations: n = [] } = e,
        i = (0, l.jsx)(j.CheckmarkLargeBoldIcon, { color: D.A.colors.CONTROL_CONNECTED_BACKGROUND_DEFAULT }),
        a = (0, l.jsx)("span", {
            className: y.nP,
            children: (0, l.jsx)(S.K, {
                icon: M.CopyIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "",
                onClick: () => {
                    (navigator.clipboard.writeText(t.code),
                        s(i),
                        T.default.track(Y.HAw.THIRD_PARTY_PARTNER_CTA_CLICKED, {
                            partner: t.partnerId,
                            cta_type: "copy code",
                            promotion: t.outboundTitle,
                            promotion_id: t.id,
                            location_stack: n,
                        }));
                },
            }),
        }),
        [o, s] = r.useState(() => a);
    if (null != t.code)
        return (0, l.jsx)("div", {
            className: y.oP,
            children: (0, l.jsxs)("div", {
                className: y.t0,
                children: [
                    (0, l.jsx)("div", {
                        className: y.cD,
                        children: (0, l.jsx)(m.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            children: t.code,
                        }),
                    }),
                    o,
                    (0, l.jsx)(U.$, {
                        variant: "secondary",
                        size: "sm",
                        text:
                            t.redeemCtaText ??
                            W.intl.formatToPlainString(W.t.DF68t7, { redemptionURL: t.redemptionURL }),
                        onClick: () => {
                            (window.open(t.redemptionURL, "_blank"),
                                T.default.track(Y.HAw.RECURRING_PROMOTION_CLAIMED),
                                T.default.track(Y.HAw.THIRD_PARTY_PARTNER_CTA_CLICKED, {
                                    partner: t.partnerId,
                                    cta_type: "visit store",
                                    promotion: t.outboundTitle,
                                    promotion_id: t.id,
                                    url: t.redemptionURL,
                                    location_stack: n,
                                }));
                        },
                    }),
                ],
            }),
        });
};
function z(e) {
    let {
        recurrence: t,
        canBeClaimed: n,
        hasClaimError: i,
        setCode: r,
        setHasClaimError: a,
        className: o,
        analyticsLocations: s = [],
        onClaim: d,
        onClaimError: c,
        isClaiming: u,
    } = e;
    return n
        ? i
            ? (0, l.jsx)("div", {
                  className: o,
                  children: (0, l.jsx)(U.$, {
                      icon: k.CircleErrorIcon,
                      variant: "critical-secondary",
                      size: "sm",
                      disabled: !0,
                      text: W.intl.string(W.t["8LKchl"]),
                  }),
              })
            : (0, l.jsx)("div", {
                  className: o,
                  children: (0, l.jsx)(U.$, {
                      icon: N.LockIcon,
                      variant: "secondary",
                      size: "sm",
                      text: t.claimCtaText ?? W.intl.string(W.t.vwASIl),
                      loading: u,
                      onClick: () => {
                          (null != d
                              ? d()
                              : (0, _.kd)({
                                    promotionId: t.id,
                                    promotionTitle: t.outboundTitle,
                                    partnerId: t.partnerId,
                                    analyticsLocations: s,
                                }).then((e) => ((0, E.LI)(e), e.code))
                          )
                              .then((e) => {
                                  null != e && r(e);
                              })
                              .catch((e) => {
                                  !1 === (null != c && c(e)) && (a(!0), V.A.captureException(e));
                              });
                      },
                  }),
              })
        : null;
}
var q = (((i = {}).INLINE = "inline"), (i.FOOTER = "footer"), i);
function J(e) {
    let {
            recurrence: t,
            titleClassName: n,
            partnerLogo: i,
            showPartnerImage: a = !1,
            roundPromotionImage: o = !1,
            titleVariant: s = "primary",
            claimButtonPlacement: d = "inline",
            footerContent: u,
            analyticsLocations: m = [],
            onClaim: f,
            onClaimError: g,
            isClaiming: A,
            hideClaimButton: p = !1,
        } = e,
        [b, C] = r.useState(t.code),
        [T, P] = r.useState(!1),
        _ = null == b;
    return (0, l.jsxs)("div", {
        className: y.lA,
        children: [
            (0, l.jsxs)("div", {
                className: y.LV,
                children: [
                    (0, l.jsxs)("div", {
                        className: y.JN,
                        children: [
                            i,
                            (0, l.jsxs)("div", {
                                className: null != n ? `${y.yO} ${n}` : y.yO,
                                children: [
                                    (0, l.jsx)(x.D, {
                                        variant: "secondary" === s ? "heading-sm/semibold" : "heading-lg/semibold",
                                        color: "text-strong",
                                        children: t.title,
                                    }),
                                    (0, l.jsxs)(c.B, {
                                        direction: "vertical",
                                        gap: 8,
                                        children: [
                                            (0, l.jsx)(x.D, {
                                                variant: "heading-xs/medium",
                                                color: "text-subtle",
                                                children: T
                                                    ? W.intl.format(W.t.i2EuFO, {
                                                          helpdeskArticle: H.A.getArticleURL(Y.MVz.RECURRING_PROMOTION),
                                                      })
                                                    : _
                                                      ? t.body
                                                      : null != t.bodyClaimed
                                                        ? W.intl.format(t.bodyClaimed, { date: t.endDate })
                                                        : t.body,
                                            }),
                                            null != t.bodyNote &&
                                                (0, l.jsx)(x.D, {
                                                    variant: "heading-xs/medium",
                                                    color: "text-subtle",
                                                    children: W.intl.format(t.bodyNote, {
                                                        partnerName: R.CD[t.partnerId].label,
                                                        helpdeskArticle: H.A.getArticleURL(Y.MVz.RECURRING_PROMOTION),
                                                    }),
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            "inline" === d &&
                                !1 === p &&
                                (0, l.jsx)(z, {
                                    recurrence: t,
                                    canBeClaimed: _,
                                    hasClaimError: T,
                                    setCode: C,
                                    setHasClaimError: P,
                                    analyticsLocations: m,
                                    onClaim: f,
                                    onClaimError: g,
                                    isClaiming: A,
                                }),
                        ],
                    }),
                    a &&
                        (0, l.jsx)("div", {
                            className: y.R4,
                            children: (0, l.jsx)(I._, {
                                src: t.asset ?? "",
                                className: y.Ys,
                                imageClassName: o || t.partnerId === R.XY ? y.Cy : void 0,
                                width: 100,
                                height: 100,
                                zoomable: !1,
                            }),
                        }),
                ],
            }),
            "footer" === d && u,
            null != b && (0, l.jsx)(X, { recurrence: { ...t, code: b }, analyticsLocations: m }),
            "footer" === d &&
                null == b &&
                !1 === p &&
                (0, l.jsx)(F, {
                    children: (0, l.jsx)(z, {
                        recurrence: t,
                        canBeClaimed: _,
                        hasClaimError: T,
                        setCode: C,
                        setHasClaimError: P,
                        className: y.qx,
                        analyticsLocations: m,
                        onClaim: f,
                        onClaimError: g,
                        isClaiming: A,
                    }),
                }),
        ],
    });
}
function $(e) {
    let { promotion: t, claimButtonPlacement: n = q.INLINE, analyticsLocations: i } = e;
    return (0, l.jsx)(J, {
        recurrence: t,
        titleVariant: "secondary",
        showPartnerImage: null != t.asset,
        roundPromotionImage: null != t.asset,
        claimButtonPlacement: n,
        analyticsLocations: i,
    });
}
var Q = n(517352),
    Z = n(325499);
(n(398523), n(881373));
var ee = n(721157);
n(675772);
var et = n(712620),
    en = n(390312),
    ei = n(220120),
    el = n(364506),
    er = n(149889);
let ea =
        "https://cdn.discordapp.com/assets/content/c93472f5033e3079579ad496c9a54a95faa23623f5b1d11590d536c861f52e7c.svg",
    eo =
        "https://cdn.discordapp.com/assets/content/6bbac5a155872455d86969ce5309725d9aa0317ba3b104b3027716e70040e11f.webp",
    es =
        "https://cdn.discordapp.com/assets/content/76f19b9f01c1c098511dcc09090cfac5a68ee07fda021bac227df6dfc75bac51.png",
    ed =
        "https://cdn.discordapp.com/assets/content/9fc3dd18f3074d23a9bf78be5287bf7a727597c962ea220a0ebda311fd7997ea.webp";
function ec(e, t) {
    if (null != e) return "single_promo" === e.type ? e.config : e.configsByOutboundTitle[t];
}
function eu() {
    return W.intl.formatToPlainString(W.t.p7BkHh, { discountPercentage: 20 });
}
function em() {
    return (0, Z.i)("ThirdPartyPromotionPartnerConfigs") ? W.intl.string(W.t.nmvvaN) : W.intl.string(W.t.igiSKe);
}
let ef = {
    [R.KS]: {
        getLockedPreview: () => ({ title: eu(), body: em(), asset: eo }),
        landingUrl: "https://steelseries.com/",
        recurringCardAsset: eo,
        outboundConfigs: {
            type: "single_promo",
            config: { getTitle: eu, getBody: em, getBodyClaimed: () => W.t.w8CXUl },
        },
    },
    [R.XY]: {
        getLockedPreview: () => ({
            title: (0, Z.i)("ThirdPartyPromotionPartnerConfigs")
                ? W.intl.formatToPlainString(G.default.PF1aT5, { discountPercentage: 30 })
                : W.intl.formatToPlainString(G.default.LsJ9hj, { discountPercent: 30 }),
            body: (0, Z.i)("ThirdPartyPromotionPartnerConfigs")
                ? W.intl.formatToPlainString(G.default.KoKwMn, {})
                : W.intl.formatToPlainString(G.default.Yl5ww1, {}),
            asset: ea,
        }),
        landingUrl: "https://www.logitech.com/",
        recurringCardAsset: ea,
        outboundConfigs: {
            type: "multiple_promo",
            configsByOutboundTitle: {
                "Logitech G": {
                    getTitle: () => W.intl.formatToPlainString(G.default.jkdhZq, { discountPercent: 30 }),
                    getBody: () => W.intl.formatToPlainString(G.default.mH30Yx, {}),
                },
                "Logitech 5%": {
                    getTitle: () => W.intl.formatToPlainString(G.default.zeBjoX, { discountPercent: 5 }),
                    getBody: () => W.intl.formatToPlainString(G.default.fC4abC, { months: 6 }),
                },
                "Logitech PRO Series Sim": {
                    getTitle: () => W.intl.formatToPlainString(G.default.pSBCjv, { discountPercent: 5 }),
                    getBody: () => W.intl.formatToPlainString(G.default.lsRjfl, {}),
                },
            },
        },
    },
    [R.uV]: {
        getLockedPreview: () => ({
            title: W.intl.string(er.default["qyXYB/"]),
            body: W.intl.string(er.default.tvS3wV),
            asset: es,
        }),
        recurringCardAsset: es,
        showSectionHeaders: !1,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => W.intl.string(er.default["qyXYB/"]),
                getBody: () => W.intl.string(er.default.tvS3wV),
                getClaimCtaText: () => W.intl.string(W.t.zA9d1J),
                getRedeemCtaText: () => W.intl.string(W.t["+zx47d"]),
            },
        },
    },
    [R.NC]: {
        getLockedPreview: () => ({
            title: W.intl.string(ei.default.CwMGMb),
            body: W.intl.formatToPlainString(ei.default["7b+4f6"], { discountPercentage: 20, months: 6 }),
            asset: ed,
        }),
        landingUrl: "https://www.youtube.com/redeem",
        oneTimeCardAsset: ed,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => W.intl.string(ei.default.CwMGMb),
                getBody: () => W.intl.formatToPlainString(ei.default["7b+4f6"], { discountPercentage: 20, months: 6 }),
                getRedeemCtaText: () => W.intl.string(ei.default.KfOPbQ),
                claimButtonPlacement: q.FOOTER,
            },
        },
        showSectionHeaders: !1,
    },
    [R.Bt]: {
        getLockedPreview: () => ({
            title: W.intl.string(el.default.xDMrVa),
            body: W.intl.formatToPlainString(el.default.LUOF3v, { date: et.AQ }),
            asset: (0, ee.VO)(R.Bt, Q.oW.OUTBOUND_PROMOTION_CLAIM_MODAL_CARD, Y.NJ8.DARK),
        }),
        showSectionHeaders: !1,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => W.intl.string(el.default.xDMrVa),
                getBody: () => W.intl.formatToPlainString(el.default.LUOF3v, { date: et.AQ }),
                getAsset: (e, t) => (0, ee.VO)(R.Bt, Q.oW.OUTBOUND_PROMOTION_CLAIM_MODAL_CARD, t),
                getClaimCtaText: () => W.intl.string(en.default["lbyFG+"]),
                getRedeemCtaText: () => W.intl.string(en.default["6rwUm2"]),
                claimButtonPlacement: q.FOOTER,
            },
        },
    },
};
var eg = n(351078);
function eA() {
    return (0, l.jsx)(L, {
        title: W.intl.string(eg.default.oDfh3O),
        body: W.intl.string(eg.default.nDEuO1),
        asset: "https://cdn.discordapp.com/assets/content/7ce3849519c8d8cd4657b08bd2c689ea934bb60f53b959a04eb3b1db5d2f002a.png",
    });
}
var ep = n(682901);
function eb(e, t) {
    return (0, o.v)(e[0], t[0]) && (0, o.v)(e[1], t[1]);
}
function eC(e, t, n) {
    let i = ef[e.partnerId ?? ""],
        l = ec(i?.outboundConfigs, e.outboundTitle);
    return {
        id: e.id,
        partnerId: e.partnerId ?? "",
        title: l?.getTitle(e) ?? e.outboundTitle,
        outboundTitle: e.outboundTitle,
        body: l?.getBody?.(e) ?? "",
        startDate: e.startDate,
        endDate: e.endDate,
        redemptionURL: e.outboundRedemptionPageLink,
        code: t,
        asset: l?.getAsset?.(e, n) ?? i?.oneTimeCardAsset,
        claimCtaText: l?.getClaimCtaText?.(),
        redeemCtaText: l?.getRedeemCtaText?.(),
    };
}
function eT(e) {
    var t;
    let n,
        i,
        { records: o, claimedOutboundPromotionCodeMap: s, theme: f, showAllCodes: g = !1, analyticsLocations: A } = e,
        [p, b] = r.useState(!1),
        T = [...o].sort((e, t) => (t.startDate > e.startDate ? 1 : -1)),
        P = g || p ? T : T.slice(0, 1),
        E = !g && !p && T.length > 1,
        O =
            ((t = o[0]?.partnerId ?? ""),
            (n = (0, a.bG)([C.A], () => (0, d.M)(C.A.theme))),
            null == (i = ef[t]?.logos) ? void 0 : n ? i.dark : i.light);
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(c.B, {
                direction: "vertical",
                gap: 12,
                children: P.map((e) => {
                    var t, n;
                    let i, r;
                    return (0, l.jsx)(
                        J,
                        {
                            recurrence:
                                ((t = s[e.id] ?? null),
                                (i = ef[e.partnerId ?? ""]),
                                (r = ec(i?.outboundConfigs, e.outboundTitle)),
                                {
                                    ...eC(e, t, f),
                                    asset: i?.recurringCardAsset ?? "",
                                    bodyClaimed: r?.getBodyClaimed?.(),
                                    redemptionURL:
                                        ((n = i?.landingUrl),
                                        "" !== e.outboundRedemptionPageLink
                                            ? e.outboundRedemptionPageLink
                                            : null != n
                                              ? n
                                              : null == t
                                                ? ""
                                                : (0, _.kc)(t, e)),
                                }),
                            partnerLogo: O,
                            showPartnerImage: !0,
                            claimButtonPlacement: q.FOOTER,
                            footerContent: g ? void 0 : (0, l.jsx)(K, {}),
                            analyticsLocations: A,
                        },
                        e.id,
                    );
                }),
            }),
            E &&
                (0, l.jsx)(u.D, {
                    className: y.K8,
                    onClick: () => {
                        b(!0);
                    },
                    children: (0, l.jsx)(m.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: W.intl.string(W.t.rjjZxV),
                    }),
                }),
        ],
    });
}
function eP(e) {
    let { partnerId: t } = e,
        n = ef[t]?.getLockedPreview?.() ?? null;
    return null == n ? null : (0, l.jsx)(L, { title: n.title, body: n.body, asset: n.asset });
}
function e_(e) {
    let {
            partnerIds: t,
            title: n,
            subtitle: i,
            modalTeaser: r,
            showXboxCard: a = !1,
            transitionState: o,
            onClose: d,
            analyticsLocationsProp: u,
        } = e,
        { promotionsLoaded: m } = (0, O.y7)(),
        { analyticsLocations: g } = (0, b.Ay)(u);
    return m
        ? (0, l.jsx)(b.f5, {
              value: g,
              children: (0, l.jsxs)(s.a, {
                  title: n,
                  subtitle: i,
                  actions: [],
                  preview: (0, l.jsx)(P.A, {
                      subscriptionTier: ep.pe.TIER_2,
                      fullWidth: !0,
                      onClick: () => {
                          d();
                      },
                      onSubscribeModalClose: (e) => {
                          if (e) return E.Ay.fetchActivePromotions();
                      },
                  }),
                  transitionState: o,
                  onClose: d,
                  children: [
                      (0, l.jsxs)(c.B, {
                          direction: "vertical",
                          gap: 12,
                          children: [a && (0, l.jsx)(eA, {}), t.map((e) => (0, l.jsx)(eP, { partnerId: e }, e))],
                      }),
                      (0, l.jsx)(eE, { modalTeaser: r }),
                  ],
              }),
          })
        : (0, l.jsx)(f.y, {});
}
function eE(e) {
    let { modalTeaser: t } = e;
    if (null == t) return null;
    let n = t.icon ?? g.NitroWheelIcon;
    return (0, l.jsxs)("div", {
        className: y.ar,
        children: [
            (0, l.jsxs)("div", {
                className: y.Uv,
                children: [
                    (0, l.jsx)(n, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                    (0, l.jsx)(m.E, {
                        variant: t.titleVariant ?? "body-sm/semibold",
                        color: "text-default",
                        children: t.title,
                    }),
                ],
            }),
            null != t.body && (0, l.jsx)(m.E, { variant: "body-sm/medium", color: "text-muted", children: t.body }),
        ],
    });
}
function eO(e) {
    let {
            partnerIds: t,
            analyticsLocations: n,
            showAllPartnerCodes: i = !1,
            title: r,
            subtitle: o,
            modalTeaser: d,
            transitionState: u,
            onClose: g,
        } = e,
        A = (0, a.bG)([C.A], () => C.A.theme),
        [b, T] = (0, a.bG)(
            [h.A],
            () => {
                let e = [],
                    n = [];
                return (
                    t.forEach((t) => {
                        let l = ef[t]?.outboundConfigs;
                        function r(e) {
                            return null != ec(l, e.outboundTitle);
                        }
                        let a = h.A.getPromotionsByPartner(t),
                            o = a.recurring.filter(r),
                            s = a.oneTime.filter(r),
                            d = h.A.lastSuccessfulClaimedOutboundPromotionCodes ?? h.A.claimedOutboundPromotionCodes;
                        (e.push(...(i ? (0, v.s6)(o, d, t, R.pt.THIRD_PARTY_OUTBOUND_RECURRING) : o)),
                            n.push(...(i ? (0, v.s6)(s, d, t, R.pt.THIRD_PARTY_OUTBOUND) : s)));
                    }),
                    [e, n]
                );
            },
            [t, i],
            eb,
        ),
        { promotionsLoaded: P, claimedOutboundPromotionCodeMap: _ } = (0, O.y7)({ retainSuccessfulCodes: i });
    if (!P) return (0, l.jsx)(f.y, {});
    let E = i ? [...n, p.A.THIRD_PARTY_PROMOTIONS_MODAL] : [p.A.THIRD_PARTY_PROMOTIONS_MODAL],
        N = t
            .map((e) => ef[e])
            .filter(Boolean)
            .every((e) => !1 !== e.showSectionHeaders),
        x = N ? { recurring: W.intl.string(G.default["9Y2p6p"]), oneTime: W.intl.string(G.default.Wm58LR) } : void 0,
        I = (0, l.jsx)(c.B, {
            direction: "vertical",
            gap: 12,
            children: T.map((e) => {
                let t = eC(e, _[e.id] ?? null, A),
                    n = ec(ef[e.partnerId ?? ""]?.outboundConfigs, e.outboundTitle);
                return (0, l.jsx)(
                    $,
                    { promotion: t, claimButtonPlacement: n?.claimButtonPlacement, analyticsLocations: E },
                    e.id,
                );
            }),
        });
    return (0, l.jsx)(s.a, {
        title: r,
        subtitle: o,
        actions: [],
        transitionState: u,
        onClose: g,
        children: (0, l.jsxs)("div", {
            className: y.kL,
            children: [
                b.length > 0 &&
                    (0, l.jsxs)(c.B, {
                        direction: "vertical",
                        gap: 12,
                        children: [
                            null != x &&
                                (0, l.jsx)(m.E, {
                                    variant: "body-md/medium",
                                    color: "text-subtle",
                                    children: x.recurring,
                                }),
                            (0, l.jsx)(eT, {
                                records: b,
                                showAllCodes: i,
                                analyticsLocations: E,
                                claimedOutboundPromotionCodeMap: _,
                                theme: A,
                            }),
                        ],
                    }),
                T.length > 0 &&
                    (N
                        ? (0, l.jsx)("div", {
                              className: y.E7,
                              children: (0, l.jsxs)(c.B, {
                                  direction: "vertical",
                                  gap: 12,
                                  children: [
                                      null != x &&
                                          (0, l.jsx)(m.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: x.oneTime,
                                          }),
                                      I,
                                  ],
                              }),
                          })
                        : I),
                (0, l.jsx)(eE, { modalTeaser: d }),
            ],
        }),
    });
}
function eh(e) {
    let {
        partnerIds: t,
        isLocked: n = !1,
        title: i,
        subtitle: r,
        modalTeaser: a,
        showXboxCard: o,
        showAllPartnerCodes: s,
        transitionState: d,
        onClose: c,
        analyticsLocations: u,
    } = e;
    return n
        ? (0, l.jsx)(e_, {
              partnerIds: t,
              title: i,
              subtitle: r,
              modalTeaser: a,
              showXboxCard: o,
              transitionState: d,
              onClose: c,
              analyticsLocationsProp: u,
          })
        : (0, l.jsx)(eO, {
              partnerIds: t,
              analyticsLocations: u,
              showAllPartnerCodes: s,
              title: i,
              subtitle: r,
              modalTeaser: a,
              transitionState: d,
              onClose: c,
          });
}
function eR(e) {
    let {
            partnerIds: t,
            isLocked: i = !1,
            title: r,
            subtitle: a,
            modalTeaser: o,
            showXboxCard: s,
            showAllPartnerCodes: d,
            analyticsLocations: c,
            onClose: u,
        } = e,
        m = s ? [...t, "xbox"] : t;
    (T.default.track(Y.HAw.THIRD_PARTY_PROMOTION_MODAL_OPENED, { partner_ids: m, partner_id: m[0], location_stack: c }),
        E.Ay.fetchActivePromotions(),
        (0, A.mM)(
            async () => {
                let { ThirdPartyPromotionsModal: e } = await Promise.resolve().then(n.bind(n, 824614));
                return (n) =>
                    (0, l.jsx)(e, {
                        ...n,
                        partnerIds: t,
                        isLocked: i,
                        title: r,
                        subtitle: a,
                        modalTeaser: o,
                        showXboxCard: s,
                        showAllPartnerCodes: d,
                        analyticsLocations: c,
                    });
            },
            { onCloseCallback: u },
        ));
}
