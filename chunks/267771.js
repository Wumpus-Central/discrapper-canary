var r = n(582128),
    o = n(568065),
    a = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            return (0, r.useMemo)(() => {
                if (null == e) return 0;
                let t = e?.features.has(a.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0 ? 0 : a.M2T[a.TVA.TIER_3],
                    n = Object.values(o.sy),
                    r = Object.values(o.YV);
                return (
                    n.concat(r).forEach((n) => {
                        null == n.includedInLevel && (n.isEnabled?.(e.id) ?? !0) && (t += n.boostPrice);
                    }),
                    t
                );
            }, [e]);
        },
    },
);
