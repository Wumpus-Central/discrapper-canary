var i = n(582128),
    r = n(688810),
    s = n(129230),
    l = n(652215);
n.d(
    t,
    {},
    {
        l: function (e) {
            let { analyticsLocations: t } = (0, r.Ay)();
            return i.useCallback(
                (n, i) => {
                    s.default.track(l.HAw.GIFT_CARDS_MARKETING_BANNER_CTA_CLICKED, {
                        surface: e,
                        cta: n,
                        partner: i?.partner,
                        url: i?.url,
                        location_stack: t,
                    });
                },
                [e, t],
            );
        },
    },
);
