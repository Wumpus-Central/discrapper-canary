Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(474726),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:il\\s*?)?(?:(questa|l'ultima|scorsa|prossima)\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(questa|l'ultima|scorsa|prossima)\\s*settimana)?(?=\\W|$)`,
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
            "ultima" == l || "scorsa" == l
                ? (u = "ultima")
                : "prossima" == l
                  ? (u = "prossima")
                  : "questa" == l && (u = "questa"),
            (0, o.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = l;
