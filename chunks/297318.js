n.d(t, { A: () => f });
var i = n(477900),
    l = n(582128),
    r = n(103271),
    a = n(829617),
    o = n(436046),
    s = n(712620),
    d = n(105442),
    c = n(331514),
    u = n(146587),
    m = n(635088);
function f(e) {
    let t = (0, o.A)("useThirdPartyPartnerPerkCards", e);
    return (0, l.useMemo)(() => {
        if (t === a.b.NONE) return null;
        let e = {
            id: s.nj,
            title: u.intl.string(c.default.ugfqKp),
            caption: (0, i.jsx)("img", { src: m.A, alt: "Call of Duty: MW4" }),
            backgroundAssetUrl:
                "https://cdn.discordapp.com/assets/content/b9b6d13755093a92031a3d24faea0c821340391971f9f5a82347d2507df39961.png",
        };
        return t === a.b.ALMOST_HERE
            ? {
                  ...e,
                  description: u.intl.formatToPlainString(c.default["Y/4agX"], { date: s.kX }),
                  pillText: u.intl.string(c.default.UvhjEc),
              }
            : {
                  ...e,
                  description: u.intl.formatToPlainString(c.default.D3CWUF, { date: s.kX }),
                  pillText: u.intl.string(d.default.OejyCi),
                  phase: r.L.TEASER,
                  teaserEndsAt: s.kX,
              };
    }, [t]);
}
