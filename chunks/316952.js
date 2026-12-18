var r = n(582128),
    o = n(855986),
    a = n(598476),
    i = n(396055),
    l = n(385703);
n.d(
    t,
    {},
    {
        S: function () {
            let e = (0, o.bG)([l.A], () => l.A.getProjectStyle()),
                t = (0, o.bG)([a.A], () => a.A.getExperimentClientOverride("2026-11-cap-project-grouping")?.variantId),
                n = e ?? (1 === t || 2 === t ? t : 0);
            return (
                r.useEffect(() => {
                    null == e && (0, i.Jd)(n);
                }, [e, n]),
                n
            );
        },
    },
);
