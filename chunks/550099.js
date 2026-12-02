var i = n(287809),
    l = n(693369),
    r = n(412260),
    a = n(795992);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            if (!(0, l.Uy)(t)) return null;
            let [n] = r.A.getPromotionsByPartner(e).oneTime;
            if (null == n) return null;
            let o = i.default.getCurrentUser(),
                s = new Date();
            return (0, a.A)(
                n.marketingComponents.filter((e) => (0, l.a9)(e, t)),
                s,
                (e) => null != o && e.isIncludedInRollout(o.id, s),
            );
        },
    },
);
