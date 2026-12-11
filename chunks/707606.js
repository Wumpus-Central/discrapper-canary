var i = n(477900);
n(582128);
var r = n(129230);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (t) => {
                let { ref: n, ...a } = t;
                return (0, i.jsx)(r.Ig.Consumer, {
                    children: (t) => (0, i.jsx)(e, { ...a, ref: n, analyticsContext: t }),
                });
            };
            return ((t.displayName = `withAnalyticsContext(${e.displayName ?? e.name})`), t);
        },
    },
);
