var r = n(582128),
    i = n(613412),
    s = n(172218),
    l = n(688810),
    a = n(139286),
    u = n(857512),
    o = n(298072),
    c = n(993408),
    d = n(623373),
    p = n(331884);
function f(e) {
    let { onImpression: t, tracksAgainAfterHidden: n } = e,
        i = r.useRef(null),
        l = r.useRef(!1),
        a = (0, s.K)((e) => {
            e
                ? l.current ||
                  (null === i.current &&
                      (i.current = setTimeout(() => {
                          (t(), (l.current = !0), (i.current = null));
                      }, 1e3)))
                : (n && (l.current = !1), null !== i.current && (clearTimeout(i.current), (i.current = null)));
        }, 0.5);
    return (
        r.useEffect(
            () => () => {
                null !== i.current && (clearTimeout(i.current), (i.current = null));
            },
            [],
        ),
        {
            visibilityRef: a,
            trackPendingImpression: r.useCallback(() => {
                l.current ||
                    (null !== i.current && (clearTimeout(i.current), (i.current = null)), t(), (l.current = !0));
            }, [t]),
        }
    );
}
n.d(
    t,
    {},
    {
        U: function (e) {
            let t = (0, u.uM)(),
                { analyticsLocations: n } = (0, l.Ay)(),
                s = (0, o.Q)(e),
                I = (0, p.o)(),
                m = (0, c.xM)(I),
                v = r.useRef(s);
            r.useEffect(() => {
                v.current = s;
            }, [s]);
            let { visibilityRef: g } = f({
                onImpression: r.useCallback(() => {
                    let r = (0, d.B1)(e);
                    (0, a.x)(
                        {
                            name: i.ImpressionNames.SHOP_CARD,
                            type: i.ImpressionTypes.VIEW,
                            properties: {
                                sku_id: r ? (e.variants[v.current]?.skuId ?? e.skuId) : e.skuId,
                                card_id: t?.cardId,
                                shop_session_id: t?.sessionId,
                                position_in_section: t?.tilePosition,
                                product_sku_ids: (0, d.B1)(e) ? e.variants.map((e) => e.skuId) : [e.skuId],
                                location_stack: n,
                                discount_source: (0, c.b_)(m),
                            },
                        },
                        !1,
                        !0,
                    );
                }, [e, t?.cardId, t?.sessionId, t?.tilePosition, n, m]),
                tracksAgainAfterHidden: !0,
            });
            return g;
        },
        w: f,
    },
);
