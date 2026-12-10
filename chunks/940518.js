var i = t(477900),
    l = t(582128),
    s = t(506774),
    r = t(192308);
let a = "HasBeenInStageChannel";
t.d(
    n,
    {},
    {
        A: function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            l.useEffect(() => {
                e &&
                    null == s.w.get(a) &&
                    ((0, r.mM)(async () => {
                        let { default: e } = await Promise.all([
                            t.e(97186),
                            t.e(658216),
                            t.e(713085),
                            t.e(756016),
                        ]).then(t.bind(t, 456947));
                        return (n) => (0, i.jsx)(e, { ...n });
                    }),
                    s.w.set(a, Date.now()));
            }, [e]);
        },
    },
);
