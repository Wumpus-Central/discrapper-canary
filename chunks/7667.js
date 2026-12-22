i(321073);
var s = i(855986),
    l = i(412260),
    n = i(852218),
    a = i(421108),
    r = i(773669),
    c = i(146587);
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, s.bG)([l.A], () => l.A.getPromotionByTypeAndId(n.pt.MARKETING_MOMENT, e) ?? null),
                i = (0, s.bG)([r.default], () => r.default.locale),
                o = t?.boostBogoMaxCredits ?? null,
                d = t?.endDate ?? null,
                u = (0, a.dA)(d),
                m = [];
            return (
                null != o && m.push(c.intl.formatToPlainString(c.t["JR+Zws"], { maxCredits: o })),
                null != d &&
                    m.push(
                        c.intl.formatToPlainString(c.t.PdIODz, {
                            date: d.toLocaleDateString(i, { month: "numeric", day: "numeric" }),
                        }),
                    ),
                { countdownText: u, terms: m.join(" ") }
            );
        },
    },
);
