var l = i(582128),
    n = i(855986),
    s = i(73825),
    a = i(97352),
    r = i(166403),
    o = i(636194),
    c = i(624456);
let u = new WeakMap();
i.d(
    e,
    {},
    {
        A: function (t) {
            let e = (0, n.bG)([r.A], () => r.A.getSubscriptions()),
                [i, d] = l.useState(() => Date.now()),
                { roleSubscriptionsByPlanIds: m, nextPeriodEnd: h } = l.useMemo(() => {
                    let t;
                    if (null == e) return { roleSubscriptionsByPlanIds: {}, nextPeriodEnd: null };
                    let l = Math.max(i, (null == (t = u.get(e)) && ((t = Date.now()), u.set(e, t)), t)),
                        n = Object.values(e);
                    return { roleSubscriptionsByPlanIds: (0, c.oi)(n, l), nextPeriodEnd: (0, c.dZ)(n, l) };
                }, [e, i]);
            l.useEffect(() => {
                if (null == h) return;
                let t = setTimeout(() => d(Date.now()), Math.min(Math.max(h - Date.now(), 0), 0x7fffffff));
                return () => clearTimeout(t);
            }, [h, i]);
            let { activeSubscription: x, activeSubscriptionListing: g } = (0, n.cf)([o.A], () => {
                    let e,
                        i = null,
                        l = null != t ? o.A.getSubscriptionGroupListing(t) : null;
                    for (let t of l?.subscription_listings_ids ?? []) {
                        let l = o.A.getSubscriptionListing(t),
                            n = l?.subscription_plans[0].id;
                        if (null == n) continue;
                        let s = m[n];
                        if (null != s) {
                            ((i = s), (e = l));
                            break;
                        }
                    }
                    return { activeSubscription: i, activeSubscriptionListing: e };
                }),
                f = g?.subscription_plans[0],
                v = f?.id,
                j = f?.sku_id,
                _ = (0, n.bG)([a.A], () => (null != v ? a.A.get(v) : null)),
                p = g?.soft_deleted;
            return (
                l.useEffect(() => {
                    null != _ || null == j || a.A.isFetchingForSKU(j) || (0, s.ur)(j, void 0, void 0, p);
                }, [_, j, p]),
                { activeSubscription: x, activeSubscriptionListing: g, activeSubscriptionPlanFromStore: _ }
            );
        },
    },
);
