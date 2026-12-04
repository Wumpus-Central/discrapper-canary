var s = r(914313),
    n = r(760914),
    i = r(426110);
r.d(
    t,
    {},
    {
        l: function (e, t) {
            let { variant: r } = s.LV.useConfig({ location: t }),
                l = (0, i.Qn)(e);
            return r === s.Ds.ALL_TIERS
                ? l
                : r === s.Ds.TIER_1_VISUALS
                  ? n.i2.TIER_1
                  : r === s.Ds.TIER_2_VISUALS
                    ? n.i2.TIER_2
                    : r === s.Ds.TIER_3_VISUALS
                      ? n.i2.TIER_3
                      : void 0;
        },
    },
);
