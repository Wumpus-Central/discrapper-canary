var r = n(582128),
    i = n(613412),
    l = n(172218),
    a = n(688810),
    s = n(139286),
    u = n(857512),
    o = n(298072),
    c = n(993408),
    d = n(623373),
    I = n(331884);
function p(e) {
    let { onImpression: t, tracksAgainAfterHidden: n } = e,
        i = r.useRef(null),
        a = r.useRef(!1),
        s = (0, l.K)((e) => {
            e
                ? a.current ||
                  (null === i.current &&
                      (i.current = setTimeout(() => {
                          (t(), (a.current = !0), (i.current = null));
                      }, 1e3)))
                : (n && (a.current = !1), null !== i.current && (clearTimeout(i.current), (i.current = null)));
        }, 0.5);
    return (
        r.useEffect(
            () => () => {
                null !== i.current && (clearTimeout(i.current), (i.current = null));
            },
            [],
        ),
        {
            visibilityRef: s,
            trackPendingImpression: r.useCallback(() => {
                a.current ||
                    (null !== i.current && (clearTimeout(i.current), (i.current = null)), t(), (a.current = !0));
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
                { analyticsLocations: n } = (0, a.Ay)(),
                l = (0, o.Q)(e),
                f = (0, I.o)(),
                m = (0, c.xM)(f),
                v = r.useRef(l);
            r.useEffect(() => {
                v.current = l;
            }, [l]);
            let { visibilityRef: g } = p({
                onImpression: r.useCallback(() => {
                    let r = (0, d.B1)(e);
                    (0, s.x)(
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
        w: p,
    },
);
