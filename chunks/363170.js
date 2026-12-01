Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(687204),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:a[mn]\\s*?)?(?:(diese[mn]|letzte[mn]|n(?:\xe4|ae)chste[mn])\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(diese|letzte|n(?:\xe4|ae)chste)\\s*woche)?(?=\\W|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return s;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase(),
            i = n.WEEKDAY_DICTIONARY[r],
            a = t[1],
            s = t[3],
            l = a || s;
        l = (l = l || "").toLowerCase();
        let u = null;
        return (
            l.match(/letzte/) ? (u = "last") : l.match(/chste/) ? (u = "next") : l.match(/diese/) && (u = "this"),
            (0, o.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = l;
