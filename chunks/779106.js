var s = r(914313),
    n = r(760914),
    i = r(426110);
r.d(
    t,
    {},
    {
        l: function (e, t) {
            let { useNewTile: r } = s.aD.useConfig({ location: t }),
                { variant: l } = s.LV.useConfig({ location: t }),
                a = (0, i.Qn)(e);
            return r || l === s.Ds.ALL_TIERS
                ? a
                : l === s.Ds.TIER_1_VISUALS
                  ? n.i2.TIER_1
                  : l === s.Ds.TIER_2_VISUALS
                    ? n.i2.TIER_2
                    : l === s.Ds.TIER_3_VISUALS
                      ? n.i2.TIER_3
                      : void 0;
        },
    },
);
