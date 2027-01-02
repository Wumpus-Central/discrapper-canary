var s = n(582128),
    l = n(568065),
    r = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            return (0, s.useMemo)(() => {
                if (null == e) return 0;
                let t = e?.features.has(r.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0 ? 0 : r.M2T[r.TVA.TIER_3],
                    n = Object.values(l.sy),
                    s = Object.values(l.YV);
                return (
                    n.concat(s).forEach((n) => {
                        null == n.includedInLevel && (n.isEnabled?.(e.id) ?? !0) && (t += n.boostPrice);
                    }),
                    t
                );
            }, [e]);
        },
    },
);
