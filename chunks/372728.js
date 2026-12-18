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
    f = n(562730),
    g = n(60163),
    A = n(652215),
    p = n(864988),
    b = n(677934),
    C = n(106750),
    T = n(146587),
    P = n(635088);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { enabled: t } = f.A.useConfig({ location: e }),
                { enabled: n } = m.A.useConfig({ location: e }),
                { assetUrl: _ } = (0, g.A)(r.oW.MARKETING_PAGE_REWARDS_BENTO_BOX),
                { analyticsLocations: E } = (0, o.Ay)(a.A.PREMIUM_MARKETING_BENTO_BOX);
            return (0, l.useMemo)(
                () =>
                    t && n && null != _
                        ? {
                              name: d.N.CODE_BLURPLE,
                              caption: (0, i.jsx)("img", { src: P.A, alt: "Call of Duty: MW4" }),
                              title: T.intl.string(C.default.E1sPHw),
                              description: T.intl.string(C.default.py5vQi),
                              previewImage: _,
                              descriptionCta: T.intl.string(b.default.WMK6Pg),
                              actions: [
                                  {
                                      variant: "secondary",
                                      text: T.intl.string(b.default.WMK6Pg),
                                      onClick: () =>
                                          (0, u.P)({
                                              partnerIds: [c.Bt],
                                              title: T.intl.string(C.default.PFtZV6),
                                              subtitle: T.intl.format(p.default.ieA3V0, {
                                                  termsUrl: s.A.getArticleURL(A.MVz.CODE_BLURPLE_PROMOTION),
                                              }),
                                              analyticsLocations: E,
                                              isLocked: !0,
                                          }),
                                  },
                              ],
                          }
                        : null,
                [t, n, _, E],
            );
        },
    },
);
