(n(323874), n(14289), n(35956));
var i = n(938822),
    r = n(935213);
n.d(
    t,
    {},
    {
        s: function (e) {
            let t,
                n = (0, i.f)();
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
