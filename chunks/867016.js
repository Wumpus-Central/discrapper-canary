t.default = {
    locale: "en",
    pluralRuleFunction: function (e, t) {
        var r = String(e).split("."),
            n = !r[1],
            i = Number(r[0]) == e,
            a = i && r[0].slice(-1),
            o = i && r[0].slice(-2);
        return t
            ? 1 == a && 11 != o
                ? "one"
                : 2 == a && 12 != o
                  ? "two"
                  : 3 == a && 13 != o
                    ? "few"
                    : "other"
            : 1 == e && n
              ? "one"
              : "other";
    },
};
