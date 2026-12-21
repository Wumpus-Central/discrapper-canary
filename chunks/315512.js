var i = n(477900),
    l = n(582128),
    r = n(517352),
    a = n(793574),
    o = n(688810),
    s = n(975571),
    d = n(920050),
    c = n(721157),
    u = n(807098),
    m = n(852218),
    f = n(824614),
    g = n(323390),
    A = n(60163),
    p = n(652215),
    b = n(390312),
    C = n(105442),
    T = n(364506),
    P = n(146587),
    _ = n(635088);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { enabled: t } = g.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }, e),
                { component: n } = (0, A.A)(r.oW.PREMIUM_HOME_REWARDS_PERK_CARD),
                { analyticsLocations: E } = (0, o.Ay)(a.A.PREMIUM_MARKETING_PERK_CARD),
                O = (0, u.T)(null != n ? (0, c.Co)(n) : null);
            return (0, l.useMemo)(
                () =>
                    t && null != O
                        ? {
                              id: d.CODE_BLURPLE_CARD_ID,
                              title: P.intl.string(T.default.E1sPHw),
                              description: P.intl.string(T.default["6AbN1y"]),
                              caption: (0, i.jsx)("img", { src: _.A, alt: "Call of Duty: MW4" }),
                              backgroundAssetUrl: O,
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              ctaText: P.intl.string(C.default.vlafDc),
                              onCtaClick: () =>
                                  (0, f.P)({
                                      partnerIds: [m.Bt],
                                      title: P.intl.string(T.default.PFtZV6),
                                      subtitle: P.intl.format(b.default.ieA3V0, {
                                          termsUrl: s.A.getArticleURL(p.MVz.CODE_BLURPLE_PROMOTION),
                                      }),
                                      analyticsLocations: E,
                                  }),
                              analyticsOptions: { thirdPartyPartner: m.Bt },
                          }
                        : null,
                [O, E, t],
            );
        },
    },
);
