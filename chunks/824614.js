(n.d(t, { ThirdPartyPromotionsModal: () => eO, P: () => eh }), n(321073));
var i,
    l = n(477900),
    a = n(582128),
    r = n(855986),
    o = n(52133),
    s = n(404938),
    d = n(366010),
    c = n(331322),
    u = n(939249),
    m = n(834730),
    g = n(289873),
    f = n(403581),
    b = n(192308),
    A = n(793574),
    p = n(688810),
    C = n(413599),
    P = n(129230),
    T = n(792656),
    _ = n(264779),
    E = n(597758),
    O = n(35587),
    h = n(412260),
    R = n(852218),
    v = n(194261),
    x = n(534514),
    N = n(251843),
    I = n(341973);
function j(e) {
    let { title: t, body: n, asset: i } = e;
    return (0, l.jsx)("div", {
        className: I.lA,
        children: (0, l.jsxs)("div", {
            className: I.LV,
            children: [
                (0, l.jsxs)("div", {
                    className: I.JN,
                    children: [
                        (0, l.jsx)("div", {
                            className: I.MC,
                            children: (0, l.jsx)(v.LockIcon, { size: "refresh_sm" }),
                        }),
                        (0, l.jsxs)("div", {
                            className: I.yO,
                            children: [
                                (0, l.jsx)(x.D, { variant: "heading-lg/semibold", color: "text-strong", children: t }),
                                (0, l.jsx)(x.D, { variant: "heading-xs/medium", color: "text-subtle", children: n }),
                            ],
                        }),
                    ],
                }),
                null != i &&
                    (0, l.jsx)("div", {
                        className: I.R4,
                        children: (0, l.jsx)(N._, {
                            src: i,
                            className: I.Ys,
                            width: 100,
                            height: 100,
                            zoomable: !1,
                            imageClassName: I.EM,
                        }),
                    }),
            ],
        }),
    });
}
var y = n(947641),
    L = n(646514),
    S = n(408278),
    D = n(624479),
    M = n(43990),
    U = n(695366),
    k = n(914410),
    B = n(5377),
    w = n(975571),
    H = n(856383),
    V = n(652215),
    W = n(107540),
    G = n(146587);
function Y() {
    let e = (0, B.N5)(),
        t = (0, B.P6)();
    return (0, l.jsxs)("div", {
        className: `${I.G9} ${I.sQ}`,
        children: [
            (0, l.jsx)(m.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                className: I.kT,
                children: G.intl.format(W.default["65EEvD"], { days: t }),
            }),
            (0, l.jsx)(k.Ay, {
                progress: e,
                variant: k.qP.UNSET,
                override: { default: { gradientStart: "var(--illo-blue-70)", gradientEnd: "var(--illo-blue-10)" } },
            }),
        ],
    });
}
function K(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: I.oP, children: (0, l.jsx)("div", { className: I.t0, children: t }) });
}
let F = (e) => {
    let { recurrence: t, analyticsLocations: n = [] } = e,
        i = (0, l.jsx)(y.CheckmarkLargeBoldIcon, { color: L.A.colors.CONTROL_CONNECTED_BACKGROUND_DEFAULT }),
        r = (0, l.jsx)("span", {
            className: I.nP,
            children: (0, l.jsx)(S.K, {
                icon: D.CopyIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "",
                onClick: () => {
                    (navigator.clipboard.writeText(t.code),
                        s(i),
                        P.default.track(V.HAw.THIRD_PARTY_PARTNER_CTA_CLICKED, {
                            partner: t.partnerId,
                            cta_type: "copy code",
                            promotion: t.outboundTitle,
                            promotion_id: t.id,
                            location_stack: n,
                        }));
                },
            }),
        }),
        [o, s] = a.useState(() => r);
    if (null != t.code)
        return (0, l.jsx)("div", {
            className: I.oP,
            children: (0, l.jsxs)("div", {
                className: I.t0,
                children: [
                    (0, l.jsx)("div", {
                        className: I.cD,
                        children: (0, l.jsx)(m.E, {
                            variant: "body-md/medium",
                            color: "text-strong",
                            children: t.code,
                        }),
                    }),
                    o,
                    (0, l.jsx)(M.$, {
                        variant: "secondary",
                        size: "sm",
                        text:
                            t.redeemCtaText ??
                            G.intl.formatToPlainString(G.t.DF68t7, { redemptionURL: t.redemptionURL }),
                        onClick: () => {
                            (window.open(t.redemptionURL, "_blank"),
                                P.default.track(V.HAw.RECURRING_PROMOTION_CLAIMED),
                                P.default.track(V.HAw.THIRD_PARTY_PARTNER_CTA_CLICKED, {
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
function X(e) {
    let {
        recurrence: t,
        canBeClaimed: n,
        hasClaimError: i,
        setCode: a,
        setHasClaimError: r,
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
                  children: (0, l.jsx)(M.$, {
                      icon: U.CircleErrorIcon,
                      variant: "critical-secondary",
                      size: "sm",
                      disabled: !0,
                      text: G.intl.string(G.t["8LKchl"]),
                  }),
              })
            : (0, l.jsx)("div", {
                  className: o,
                  children: (0, l.jsx)(M.$, {
                      icon: v.LockIcon,
                      variant: "secondary",
                      size: "sm",
                      text: t.claimCtaText ?? G.intl.string(G.t.vwASIl),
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
                                  null != e && a(e);
                              })
                              .catch((e) => {
                                  !1 === (null != c && c(e)) && (r(!0), H.A.captureException(e));
                              });
                      },
                  }),
              })
        : null;
}
var z = (((i = {}).INLINE = "inline"), (i.FOOTER = "footer"), i);
function q(e) {
    let {
            recurrence: t,
            titleClassName: n,
            partnerLogo: i,
            showPartnerImage: r = !1,
            roundPromotionImage: o = !1,
            titleVariant: s = "primary",
            claimButtonPlacement: d = "inline",
            footerContent: u,
            analyticsLocations: m = [],
            onClaim: g,
            onClaimError: f,
            isClaiming: b,
            hideClaimButton: A = !1,
        } = e,
        [p, C] = a.useState(t.code),
        [P, T] = a.useState(!1),
        _ = null == p;
    return (0, l.jsxs)("div", {
        className: I.lA,
        children: [
            (0, l.jsxs)("div", {
                className: I.LV,
                children: [
                    (0, l.jsxs)("div", {
                        className: I.JN,
                        children: [
                            i,
                            (0, l.jsxs)("div", {
                                className: null != n ? `${I.yO} ${n}` : I.yO,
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
                                                children: P
                                                    ? G.intl.format(G.t.i2EuFO, {
                                                          helpdeskArticle: w.A.getArticleURL(V.MVz.RECURRING_PROMOTION),
                                                      })
                                                    : _
                                                      ? t.body
                                                      : null != t.bodyClaimed
                                                        ? G.intl.format(t.bodyClaimed, { date: t.endDate })
                                                        : t.body,
                                            }),
                                            null != t.bodyNote &&
                                                (0, l.jsx)(x.D, {
                                                    variant: "heading-xs/medium",
                                                    color: "text-subtle",
                                                    children: G.intl.format(t.bodyNote, {
                                                        partnerName: R.CD[t.partnerId].label,
                                                        helpdeskArticle: w.A.getArticleURL(V.MVz.RECURRING_PROMOTION),
                                                    }),
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            "inline" === d &&
                                !1 === A &&
                                (0, l.jsx)(X, {
                                    recurrence: t,
                                    canBeClaimed: _,
                                    hasClaimError: P,
                                    setCode: C,
                                    setHasClaimError: T,
                                    analyticsLocations: m,
                                    onClaim: g,
                                    onClaimError: f,
                                    isClaiming: b,
                                }),
                        ],
                    }),
                    r &&
                        (0, l.jsx)("div", {
                            className: I.R4,
                            children: (0, l.jsx)(N._, {
                                src: t.asset ?? "",
                                className: I.Ys,
                                imageClassName: o || t.partnerId === R.XY ? I.Cy : void 0,
                                width: 100,
                                height: 100,
                                zoomable: !1,
                            }),
                        }),
                ],
            }),
            "footer" === d && u,
            null != p && (0, l.jsx)(F, { recurrence: { ...t, code: p }, analyticsLocations: m }),
            "footer" === d &&
                null == p &&
                !1 === A &&
                (0, l.jsx)(K, {
                    children: (0, l.jsx)(X, {
                        recurrence: t,
                        canBeClaimed: _,
                        hasClaimError: P,
                        setCode: C,
                        setHasClaimError: T,
                        className: I.qx,
                        analyticsLocations: m,
                        onClaim: g,
                        onClaimError: f,
                        isClaiming: b,
                    }),
                }),
        ],
    });
}
function $(e) {
    let { promotion: t, claimButtonPlacement: n = z.INLINE, analyticsLocations: i } = e;
    return (0, l.jsx)(q, {
        recurrence: t,
        titleVariant: "secondary",
        showPartnerImage: null != t.asset,
        roundPromotionImage: null != t.asset,
        claimButtonPlacement: n,
        analyticsLocations: i,
    });
}
var J = n(517352),
    Q = n(325499);
(n(398523), n(881373));
var Z = n(721157);
n(675772);
var ee = n(712620),
    et = n(464660),
    en = n(653684),
    ei = n(667510),
    el = n(952645);
let ea =
        "https://cdn.discordapp.com/assets/content/c93472f5033e3079579ad496c9a54a95faa23623f5b1d11590d536c861f52e7c.svg",
    er =
        "https://cdn.discordapp.com/assets/content/6bbac5a155872455d86969ce5309725d9aa0317ba3b104b3027716e70040e11f.webp",
    eo =
        "https://cdn.discordapp.com/assets/content/76f19b9f01c1c098511dcc09090cfac5a68ee07fda021bac227df6dfc75bac51.png",
    es =
        "https://cdn.discordapp.com/assets/content/9fc3dd18f3074d23a9bf78be5287bf7a727597c962ea220a0ebda311fd7997ea.webp";
function ed(e, t) {
    if (null != e) return "single_promo" === e.type ? e.config : e.configsByOutboundTitle[t];
}
function ec() {
    return G.intl.formatToPlainString(G.t.p7BkHh, { discountPercentage: 20 });
}
function eu() {
    return (0, Q.i)("ThirdPartyPromotionPartnerConfigs") ? G.intl.string(G.t.nmvvaN) : G.intl.string(G.t.igiSKe);
}
let em = {
    [R.KS]: {
        getLockedPreview: () => ({ title: ec(), body: eu(), asset: er }),
        landingUrl: "https://steelseries.com/",
        recurringCardAsset: er,
        outboundConfigs: {
            type: "single_promo",
            config: { getTitle: ec, getBody: eu, getBodyClaimed: () => G.t.w8CXUl },
        },
    },
    [R.XY]: {
        getLockedPreview: () => ({
            title: (0, Q.i)("ThirdPartyPromotionPartnerConfigs")
                ? G.intl.formatToPlainString(W.default.PF1aT5, { discountPercentage: 30 })
                : G.intl.formatToPlainString(W.default.LsJ9hj, { discountPercent: 30 }),
            body: (0, Q.i)("ThirdPartyPromotionPartnerConfigs")
                ? G.intl.formatToPlainString(W.default.KoKwMn, {})
                : G.intl.formatToPlainString(W.default.Yl5ww1, {}),
            asset: ea,
        }),
        landingUrl: "https://www.logitech.com/",
        recurringCardAsset: ea,
        outboundConfigs: {
            type: "multiple_promo",
            configsByOutboundTitle: {
                "Logitech G": {
                    getTitle: () => G.intl.formatToPlainString(W.default.jkdhZq, { discountPercent: 30 }),
                    getBody: () => G.intl.formatToPlainString(W.default.mH30Yx, {}),
                },
                "Logitech 5%": {
                    getTitle: () => G.intl.formatToPlainString(W.default.zeBjoX, { discountPercent: 5 }),
                    getBody: () => G.intl.formatToPlainString(W.default.fC4abC, { months: 6 }),
                },
                "Logitech PRO Series Sim": {
                    getTitle: () => G.intl.formatToPlainString(W.default.pSBCjv, { discountPercent: 5 }),
                    getBody: () => G.intl.formatToPlainString(W.default.lsRjfl, {}),
                },
            },
        },
    },
    [R.uV]: {
        getLockedPreview: () => ({
            title: G.intl.string(el.default["qyXYB/"]),
            body: G.intl.string(el.default.tvS3wV),
            asset: eo,
        }),
        recurringCardAsset: eo,
        showSectionHeaders: !1,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => G.intl.string(el.default["qyXYB/"]),
                getBody: () => G.intl.string(el.default.tvS3wV),
                getClaimCtaText: () => G.intl.string(G.t.zA9d1J),
                getRedeemCtaText: () => G.intl.string(G.t["+zx47d"]),
            },
        },
    },
    [R.NC]: {
        getLockedPreview: () => ({
            title: G.intl.string(en.default.CwMGMb),
            body: G.intl.formatToPlainString(en.default["7b+4f6"], { discountPercentage: 20, months: 6 }),
            asset: es,
        }),
        landingUrl: "https://www.youtube.com/redeem",
        oneTimeCardAsset: es,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => G.intl.string(en.default.CwMGMb),
                getBody: () => G.intl.formatToPlainString(en.default["7b+4f6"], { discountPercentage: 20, months: 6 }),
                getRedeemCtaText: () => G.intl.string(en.default.KfOPbQ),
                claimButtonPlacement: z.FOOTER,
            },
        },
        showSectionHeaders: !1,
    },
    [R.Bt]: {
        getLockedPreview: () => ({
            title: G.intl.string(ei.default.xDMrVa),
            body: G.intl.formatToPlainString(ei.default.LUOF3v, { date: ee.AQ }),
            asset: (0, Z.VO)(R.Bt, J.oW.OUTBOUND_PROMOTION_CLAIM_MODAL_CARD, V.NJ8.DARK),
        }),
        showSectionHeaders: !1,
        outboundConfigs: {
            type: "single_promo",
            config: {
                getTitle: () => G.intl.string(ei.default.xDMrVa),
                getBody: () => G.intl.formatToPlainString(ei.default.LUOF3v, { date: ee.AQ }),
                getAsset: (e, t) => (0, Z.VO)(R.Bt, J.oW.OUTBOUND_PROMOTION_CLAIM_MODAL_CARD, t),
                getClaimCtaText: () => G.intl.string(et.default["lbyFG+"]),
                getRedeemCtaText: () => G.intl.string(et.default["6rwUm2"]),
                claimButtonPlacement: z.FOOTER,
            },
        },
    },
};
var eg = n(336506);
function ef() {
    return (0, l.jsx)(j, {
        title: G.intl.string(eg.default.oDfh3O),
        body: G.intl.string(eg.default.nDEuO1),
        asset: "https://cdn.discordapp.com/assets/content/7ce3849519c8d8cd4657b08bd2c689ea934bb60f53b959a04eb3b1db5d2f002a.png",
    });
}
var eb = n(682901);
function eA(e, t) {
    return (0, o.v)(e[0], t[0]) && (0, o.v)(e[1], t[1]);
}
function ep(e, t, n) {
    let i = em[e.partnerId ?? ""],
        l = ed(i?.outboundConfigs, e.outboundTitle);
    return {
        id: e.id,
        partnerId: e.partnerId ?? "",
        title: l?.getTitle(e) ?? "",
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
function eC(e) {
    var t;
    let n,
        i,
        { records: o, claimedOutboundPromotionCodeMap: s, theme: g } = e,
        [f, b] = a.useState(!1),
        p = [...o].sort((e, t) => (t.startDate > e.startDate ? 1 : -1)),
        P = f ? p : p.slice(0, 1),
        T = !f && p.length > 1,
        E =
            ((t = o[0]?.partnerId ?? ""),
            (n = (0, r.bG)([C.A], () => (0, d.M)(C.A.theme))),
            null == (i = em[t]?.logos) ? void 0 : n ? i.dark : i.light);
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(c.B, {
                direction: "vertical",
                gap: 12,
                children: P.map((e) => {
                    var t, n;
                    let i, a;
                    return (0, l.jsx)(
                        q,
                        {
                            recurrence:
                                ((t = s[e.id] ?? null),
                                (i = em[e.partnerId ?? ""]),
                                (a = ed(i?.outboundConfigs, e.outboundTitle)),
                                {
                                    ...ep(e, t, g),
                                    asset: i?.recurringCardAsset ?? "",
                                    bodyClaimed: a?.getBodyClaimed?.(),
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
                            partnerLogo: E,
                            showPartnerImage: !0,
                            claimButtonPlacement: z.FOOTER,
                            footerContent: (0, l.jsx)(Y, {}),
                            analyticsLocations: [A.A.THIRD_PARTY_PROMOTIONS_MODAL],
                        },
                        e.id,
                    );
                }),
            }),
            T &&
                (0, l.jsx)(u.D, {
                    className: I.K8,
                    onClick: () => {
                        b(!0);
                    },
                    children: (0, l.jsx)(m.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: G.intl.string(G.t.rjjZxV),
                    }),
                }),
        ],
    });
}
function eP(e) {
    let { partnerId: t } = e,
        n = em[t]?.getLockedPreview?.() ?? null;
    return null == n ? null : (0, l.jsx)(j, { title: n.title, body: n.body, asset: n.asset });
}
function eT(e) {
    let {
            partnerIds: t,
            title: n,
            subtitle: i,
            modalTeaser: a,
            showXboxCard: r = !1,
            transitionState: o,
            onClose: d,
            analyticsLocationsProp: u,
        } = e,
        { promotionsLoaded: m } = (0, O.y7)(),
        { analyticsLocations: f } = (0, p.Ay)(u);
    return m
        ? (0, l.jsx)(p.f5, {
              value: f,
              children: (0, l.jsxs)(s.a, {
                  title: n,
                  subtitle: i,
                  actions: [],
                  preview: (0, l.jsx)(T.A, {
                      subscriptionTier: eb.pe.TIER_2,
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
                          children: [r && (0, l.jsx)(ef, {}), t.map((e) => (0, l.jsx)(eP, { partnerId: e }, e))],
                      }),
                      (0, l.jsx)(e_, { modalTeaser: a }),
                  ],
              }),
          })
        : (0, l.jsx)(g.y, {});
}
function e_(e) {
    let { modalTeaser: t } = e;
    if (null == t) return null;
    let n = t.icon ?? f.NitroWheelIcon;
    return (0, l.jsxs)("div", {
        className: I.ar,
        children: [
            (0, l.jsxs)("div", {
                className: I.Uv,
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
function eE(e) {
    let { partnerIds: t, title: n, subtitle: i, modalTeaser: a, transitionState: o, onClose: d } = e,
        u = (0, r.bG)([C.A], () => C.A.theme),
        [f, b] = (0, r.bG)(
            [h.A],
            () => {
                let e = [],
                    n = [];
                return (
                    t.forEach((t) => {
                        let i = em[t]?.outboundConfigs;
                        function l(e) {
                            return null != ed(i, e.outboundTitle);
                        }
                        let a = h.A.getPromotionsByPartner(t);
                        (e.push(...a.recurring.filter(l)), n.push(...a.oneTime.filter(l)));
                    }),
                    [e, n]
                );
            },
            [t],
            eA,
        ),
        { promotionsLoaded: p, claimedOutboundPromotionCodeMap: P } = (0, O.y7)();
    if (!p) return (0, l.jsx)(g.y, {});
    let T = t
            .map((e) => em[e])
            .filter(Boolean)
            .every((e) => !1 !== e.showSectionHeaders),
        _ = T ? { recurring: G.intl.string(W.default["9Y2p6p"]), oneTime: G.intl.string(W.default.Wm58LR) } : void 0,
        E = (0, l.jsx)(c.B, {
            direction: "vertical",
            gap: 12,
            children: b.map((e) => {
                let t = ep(e, P[e.id] ?? null, u),
                    n = ed(em[e.partnerId ?? ""]?.outboundConfigs, e.outboundTitle);
                return (0, l.jsx)(
                    $,
                    {
                        promotion: t,
                        claimButtonPlacement: n?.claimButtonPlacement,
                        analyticsLocations: [A.A.THIRD_PARTY_PROMOTIONS_MODAL],
                    },
                    e.id,
                );
            }),
        });
    return (0, l.jsx)(s.a, {
        title: n,
        subtitle: i,
        actions: [],
        transitionState: o,
        onClose: d,
        children: (0, l.jsxs)("div", {
            className: I.kL,
            children: [
                f.length > 0 &&
                    (0, l.jsxs)(c.B, {
                        direction: "vertical",
                        gap: 12,
                        children: [
                            null != _ &&
                                (0, l.jsx)(m.E, {
                                    variant: "body-md/medium",
                                    color: "text-subtle",
                                    children: _.recurring,
                                }),
                            (0, l.jsx)(eC, { records: f, claimedOutboundPromotionCodeMap: P, theme: u }),
                        ],
                    }),
                b.length > 0 &&
                    (T
                        ? (0, l.jsx)("div", {
                              className: I.E7,
                              children: (0, l.jsxs)(c.B, {
                                  direction: "vertical",
                                  gap: 12,
                                  children: [
                                      null != _ &&
                                          (0, l.jsx)(m.E, {
                                              variant: "body-md/medium",
                                              color: "text-subtle",
                                              children: _.oneTime,
                                          }),
                                      E,
                                  ],
                              }),
                          })
                        : E),
                (0, l.jsx)(e_, { modalTeaser: a }),
            ],
        }),
    });
}
function eO(e) {
    let {
        partnerIds: t,
        isLocked: n = !1,
        title: i,
        subtitle: a,
        modalTeaser: r,
        showXboxCard: o,
        transitionState: s,
        onClose: d,
        analyticsLocations: c,
    } = e;
    return n
        ? (0, l.jsx)(eT, {
              partnerIds: t,
              title: i,
              subtitle: a,
              modalTeaser: r,
              showXboxCard: o,
              transitionState: s,
              onClose: d,
              analyticsLocationsProp: c,
          })
        : (0, l.jsx)(eE, { partnerIds: t, title: i, subtitle: a, modalTeaser: r, transitionState: s, onClose: d });
}
function eh(e) {
    let {
            partnerIds: t,
            isLocked: i = !1,
            title: a,
            subtitle: r,
            modalTeaser: o,
            showXboxCard: s,
            analyticsLocations: d,
            onClose: c,
        } = e,
        u = s ? [...t, "xbox"] : t;
    (P.default.track(V.HAw.THIRD_PARTY_PROMOTION_MODAL_OPENED, { partner_ids: u, partner_id: u[0], location_stack: d }),
        E.Ay.fetchActivePromotions(),
        (0, b.mM)(
            async () => {
                let { ThirdPartyPromotionsModal: e } = await Promise.resolve().then(n.bind(n, 824614));
                return (n) =>
                    (0, l.jsx)(e, {
                        ...n,
                        partnerIds: t,
                        isLocked: i,
                        title: a,
                        subtitle: r,
                        modalTeaser: o,
                        showXboxCard: s,
                        analyticsLocations: d,
                    });
            },
            { onCloseCallback: c },
        ));
}
