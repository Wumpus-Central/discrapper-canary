var n = l(811996),
    a = l(773669),
    r = l(832163);
l(652215);
var i = l(804280),
    s = l(792996);
let o = {
        [n.U.DESKTOP]: "PC",
        [n.U.XBOX]: "Xbox",
        [n.U.PLAYSTATION]: "PlayStation",
        [n.U.SWITCH]: "Switch",
        [n.U.APPLE_ARCADE]: "Apple Arcade",
        [n.U.NETFLIX]: "Netflix",
        [n.U.AMAZON_KIDS_PLUS]: "Amazon Kids+",
    },
    c = [n.U.PLAYSTATION];
function d(e) {
    let t = (function (e) {
        if (null == e) return c;
        let t = r.A.getConfigForApplicationId(e);
        return null == t ? c : t.excludedPlatforms;
    })(e);
    return 0 === t.length
        ? ""
        : s.intl.formatToPlainString(i.default["5h8p5P"], {
              platforms: new Intl.ListFormat(a.default.locale).format(t.map((e) => o[e])),
              count: t.length,
          });
}
l.d(
    t,
    {},
    {
        dI: function (e) {
            let t = e.name;
            return s.intl.format(i.default.fO4b1C, { applicationName: t, platforms_info: d(e.id) });
        },
        k3: function (e) {
            return s.intl.format(i.default.Q0dHYO, { platforms_info: d(e?.id) });
        },
        x0: function (e, t) {
            let { hasAlreadyLinked: l } = t,
                n = e.name,
                a = l ? i.default.yqAKVO : i.default.vyAtfo;
            return s.intl.format(a, { applicationName: n, platforms_info: d(e.id) });
        },
    },
);
