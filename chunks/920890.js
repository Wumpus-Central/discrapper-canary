(IntlMessageFormat.__addLocaleData({
    locale: "hr",
    pluralRuleFunction: function (e, t) {
        var r = String(e).split("."),
            n = r[0],
            i = r[1] || "",
            a = !r[1],
            o = n.slice(-1),
            s = n.slice(-2),
            l = i.slice(-1),
            u = i.slice(-2);
        return t
            ? "other"
            : (a && 1 == o && 11 != s) || (1 == l && 11 != u)
              ? "one"
              : (a && o >= 2 && o <= 4 && (s < 12 || s > 14)) || (l >= 2 && l <= 4 && (u < 12 || u > 14))
                ? "few"
                : "other";
    },
}),
    IntlMessageFormat.__addLocaleData({ locale: "hr-BA", parentLocale: "hr" }));
