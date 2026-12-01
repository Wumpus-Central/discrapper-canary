IntlMessageFormat.__addLocaleData({
    locale: "pl",
    pluralRuleFunction: function (e, t) {
        var r = String(e).split("."),
            n = r[0],
            i = !r[1],
            a = n.slice(-1),
            o = n.slice(-2);
        return t
            ? "other"
            : 1 == e && i
              ? "one"
              : i && a >= 2 && a <= 4 && (o < 12 || o > 14)
                ? "few"
                : (i && 1 != n && (0 == a || 1 == a)) || (i && a >= 5 && a <= 9) || (i && o >= 12 && o <= 14)
                  ? "many"
                  : "other";
    },
});
