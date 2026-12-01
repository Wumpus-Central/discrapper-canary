Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(722279),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:(?:ce)\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(dernier|prochain)\\s*)?(?=\\W|\\d|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return s;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            i = n.WEEKDAY_DICTIONARY[r];
        if (void 0 === i) return null;
        let a = t[2];
        a = (a = a || "").toLowerCase();
        let s = null;
        return (
            "dernier" == a ? (s = "last") : "prochain" == a && (s = "next"),
            (0, o.createParsingComponentsAtWeekday)(e.reference, i, s)
        );
    }
}
t.default = l;
