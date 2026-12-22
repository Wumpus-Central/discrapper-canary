var a = n(582128),
    i = n(435558),
    s = n(129230),
    r = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { boxType: t, thirdPartyPartner: n } = e,
                l = a.useRef(null),
                c = a.useRef(!1);
            return {
                sectionRef: l,
                handleVisibilityChange: a.useCallback(
                    (e) => {
                        if (e && !c.current) {
                            c.current = !0;
                            let e = { box_type: (0, i.snakeCase)(t) };
                            (null != n && (e.third_party_partner = n),
                                s.default.track(r.HAw.PREMIUM_MARKETING_BENTO_BOX_IMPRESSION, e));
                        }
                    },
                    [t, n],
                ),
            };
        },
    },
);
