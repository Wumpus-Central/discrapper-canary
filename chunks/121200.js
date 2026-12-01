Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(176891),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:(este|esta|passado|pr[o\xf3]ximo)\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(este|esta|passado|pr[\xf3o]ximo)\\s*semana)?(?=\\W|\\d|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return s;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase(),
            i = n.WEEKDAY_DICTIONARY[r];
        if (void 0 === i) return null;
        let a = t[1],
            s = t[3],
            l = a || s || "";
        l = l.toLowerCase();
        let u = null;
        return (
            "passado" == l
                ? (u = "this")
                : "pr\xf3ximo" == l || "proximo" == l
                  ? (u = "next")
                  : "este" == l && (u = "this"),
            (0, o.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = l;
