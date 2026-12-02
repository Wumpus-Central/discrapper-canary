var i = n(477900),
    l = n(582128),
    r = n(517352),
    a = n(793574),
    o = n(688810),
    s = n(975571),
    d = n(713271),
    c = n(852218),
    u = n(824614),
    m = n(323390),
    g = n(562730),
    f = n(60163),
    b = n(652215),
    A = n(464660),
    p = n(30838),
    C = n(667510),
    P = n(792996),
    E = n(635088);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { enabled: t } = g.A.useConfig({ location: e }),
                { enabled: n } = m.A.useConfig({ location: e }),
                { assetUrl: T } = (0, f.A)(r.oW.MARKETING_PAGE_REWARDS_BENTO_BOX),
                { analyticsLocations: _ } = (0, o.Ay)(a.A.PREMIUM_MARKETING_BENTO_BOX);
            return (0, l.useMemo)(
                () =>
                    t && n && null != T
                        ? {
                              name: d.N.CODE_BLURPLE,
                              caption: (0, i.jsx)("img", { src: E.A, alt: "Call of Duty: MW4" }),
                              title: P.intl.string(C.default.E1sPHw),
                              description: P.intl.string(C.default.py5vQi),
                              previewImage: T,
                              descriptionCta: P.intl.string(p.default.WMK6Pg),
                              actions: [
                                  {
                                      variant: "secondary",
                                      text: P.intl.string(p.default.WMK6Pg),
                                      onClick: () =>
                                          (0, u.P)({
                                              partnerIds: [c.Bt],
                                              title: P.intl.string(C.default.PFtZV6),
                                              subtitle: P.intl.format(A.default.ieA3V0, {
                                                  termsUrl: s.A.getArticleURL(b.MVz.CODE_BLURPLE_PROMOTION),
                                              }),
                                              analyticsLocations: _,
                                              isLocked: !0,
                                          }),
                                  },
                              ],
                          }
                        : null,
                [t, n, T, _],
            );
        },
    },
);
