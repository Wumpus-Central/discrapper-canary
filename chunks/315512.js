var i = n(477900),
    l = n(582128),
    a = n(517352),
    r = n(793574),
    o = n(688810),
    s = n(975571),
    d = n(920050),
    c = n(721157),
    u = n(807098),
    m = n(852218),
    g = n(824614),
    f = n(323390),
    b = n(60163),
    A = n(652215),
    p = n(464660),
    C = n(30838),
    P = n(667510),
    T = n(792996),
    _ = n(635088);
n.d(
    t,
    {},
    {
        A: function () {
            let { enabled: e } = f.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                { component: t } = (0, b.A)(a.oW.PREMIUM_HOME_REWARDS_PERK_CARD),
                { analyticsLocations: n } = (0, o.Ay)(r.A.PREMIUM_MARKETING_PERK_CARD),
                E = (0, u.T)(null != t ? (0, c.Co)(t) : null);
            return (0, l.useMemo)(
                () =>
                    e && null != E
                        ? {
                              id: d.CODE_BLURPLE_CARD_ID,
                              title: T.intl.string(P.default.E1sPHw),
                              description: T.intl.string(P.default["6AbN1y"]),
                              caption: (0, i.jsx)("img", { src: _.A, alt: "Call of Duty: MW4" }),
                              backgroundAssetUrl: E,
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              ctaText: T.intl.string(C.default.vlafDc),
                              onCtaClick: () =>
                                  (0, g.P)({
                                      partnerIds: [m.Bt],
                                      title: T.intl.string(P.default.PFtZV6),
                                      subtitle: T.intl.format(p.default.ieA3V0, {
                                          termsUrl: s.A.getArticleURL(A.MVz.CODE_BLURPLE_PROMOTION),
                                      }),
                                      analyticsLocations: n,
                                  }),
                              analyticsOptions: { thirdPartyPartner: m.Bt },
                          }
                        : null,
                [E, n, e],
            );
        },
    },
);
