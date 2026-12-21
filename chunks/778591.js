var i = n(792216),
    r = n(505779),
    a = n(855986),
    s = n(311043),
    l = n(240248),
    o = n(652215);
function d(e) {
    return `https://store.steampowered.com/app/${encodeURIComponent(e)}`;
}
n.d(
    t,
    {},
    {
        I: function (e) {
            return (0, a.bG)(
                [s.A],
                () => {
                    if (null == e) return null;
                    let t = s.A.getGame(e);
                    if (null == t || t.steamReleaseStatus === i.Y.RETIRED_ABANDONED) return null;
                    let n = t.websites.find((e) => e.category === r.V1.STEAM)?.url,
                        a = t.thirdPartySkus.filter((e) => e.distributor === o.d3x.STEAM && !(0, l.uJ)(e.id)),
                        c = a[0]?.id,
                        u = (0, l.uJ)(c) ? null : d(c);
                    return a.length > 1 && null != n ? n : null != u ? u : null != n ? n : null;
                },
                [e],
            );
        },
        Z: d,
    },
);
