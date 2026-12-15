var l = n(582128),
    a = n(288106),
    r = n(871123);
n.d(
    e,
    {},
    {
        h: function (t) {
            let e = t?.rewardRequirements,
                n = t?.rewardStatus;
            return l.useMemo(() => {
                if (n === a.GM.EARNED || n === a.GM.CONSUMED) return null;
                let t = (e ?? []).filter(r.Ww);
                return 1 !== t.length || 1 !== t[0].skuIds.length
                    ? null
                    : { applicationId: t[0].applicationId, skuId: t[0].skuIds[0] };
            }, [e, n]);
        },
    },
);
