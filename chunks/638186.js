Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(288534),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:p\xe5\\s*?)?(?:(f\xf6rra|senaste|n\xe4sta|kommande)\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(f\xf6rra|senaste|n\xe4sta|kommande)\\s*vecka)?(?=\\W|$)`,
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
            l.match(/f\xf6rra|senaste/) ? (u = "last") : l.match(/n\xe4sta|kommande/) && (u = "next"),
            (0, o.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = l;
