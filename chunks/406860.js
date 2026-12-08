var s = n(582128),
    a = n(435558),
    i = n(129230),
    r = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { boxType: t, thirdPartyPartner: n } = e,
                l = s.useRef(null),
                d = s.useRef(!1);
            return {
                sectionRef: l,
                handleVisibilityChange: s.useCallback(
                    (e) => {
                        if (e && !d.current) {
                            d.current = !0;
                            let e = { box_type: (0, a.snakeCase)(t) };
                            (null != n && (e.third_party_partner = n),
                                i.default.track(r.HAw.PREMIUM_MARKETING_BENTO_BOX_IMPRESSION, e));
                        }
                    },
                    [t, n],
                ),
            };
        },
    },
);
