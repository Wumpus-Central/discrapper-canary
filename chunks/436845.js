(n(323874), n(14289), n(35956));
var i = n(430593),
    r = n(935213);
n.d(
    t,
    {},
    {
        s: function (e) {
            let t,
                n = i.A.getGrant();
            if (null == n) return e;
            try {
                t = new URL(e);
            } catch {
                return e;
            }
            return (t.searchParams.set(r.$, n), t.toString());
        },
    },
);
