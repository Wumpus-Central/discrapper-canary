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
    g = n(824614),
    f = n(323390),
    b = n(60163),
    A = n(652215),
    p = n(464660),
    C = n(30838),
    P = n(667510),
    E = n(792996),
    T = n(635088);
n.d(
    t,
    {},
    {
        A: function () {
            let { enabled: e } = f.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                { component: t } = (0, b.A)(r.oW.PREMIUM_HOME_REWARDS_PERK_CARD),
                { analyticsLocations: n } = (0, o.Ay)(a.A.PREMIUM_MARKETING_PERK_CARD),
                _ = (0, u.T)(null != t ? (0, c.Co)(t) : null);
            return (0, l.useMemo)(
                () =>
                    e && null != _
                        ? {
                              id: d.CODE_BLURPLE_CARD_ID,
                              title: E.intl.string(P.default.E1sPHw),
                              description: E.intl.string(P.default["6AbN1y"]),
                              caption: (0, i.jsx)("img", { src: T.A, alt: "Call of Duty: MW4" }),
                              backgroundAssetUrl: _,
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              ctaText: E.intl.string(C.default.vlafDc),
                              onCtaClick: () =>
                                  (0, g.P)({
                                      partnerIds: [m.Bt],
                                      title: E.intl.string(P.default.PFtZV6),
                                      subtitle: E.intl.format(p.default.ieA3V0, {
                                          termsUrl: s.A.getArticleURL(A.MVz.CODE_BLURPLE_PROMOTION),
                                      }),
                                      analyticsLocations: n,
                                  }),
                              analyticsOptions: { thirdPartyPartner: m.Bt },
                          }
                        : null,
                [_, n, e],
            );
        },
    },
);
