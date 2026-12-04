var l = n(582128),
    r = n(855986),
    i = n(241572),
    u = n(597758),
    o = n(412260),
    a = n(316511);
function c(e) {
    l.useEffect(() => {
        (0, u.BE)();
    }, []);
    let t = (0, r.bG)([o.A, i.A], () => {
            let t = e();
            if (null == t) return null;
            let n = t.promotionId,
                l = o.A.getMarketingPromotionForEligibility(n);
            return (0, a.A)(l, i.A) ? t : null;
        }),
        n = (0, r.bG)([o.A], () => o.A.getMarketingPromotionForEligibility(t?.promotionId ?? "")),
        c = n?.endDate,
        s = l.useMemo(() => {
            let e = { endDate: c, expired: !1 },
                t = { endDate: c, expired: !0 };
            return () => (null != c && c.getTime() <= Date.now() ? t : e);
        }, [c]),
        d = l.useCallback(
            (e) => {
                let t;
                if (null == c) return () => {};
                let n = c.getTime(),
                    l = n - Date.now();
                if (l <= 0 || l >= 864e5) return () => {};
                let r = () => {
                    let l = n - Date.now();
                    l > 0 ? (t = setTimeout(r, l)) : e();
                };
                return ((t = setTimeout(r, l)), () => clearTimeout(t));
            },
            [c],
        );
    return l.useSyncExternalStore(d, s, s).expired ? null : t;
}
n.d(
    t,
    {},
    {
        CR: c,
        Th: 864e5,
        uF: function (e) {
            return c(() => o.A.getMarketingComponentBySurface(e));
        },
    },
);
