Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(574253),
    a = r(798401),
    o = r(40840),
    s = r(167385),
    l = RegExp(
        `((?:in)\\s*)?(${(0, a.matchAnyPattern)(n.MONTH_DICTIONARY)})\\s*(?:(?:,|-|of)?\\s*(${o.YEAR_PATTERN})?)?(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`,
        "i",
    );
class u extends s.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return l;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase();
        if (t[0].length <= 3 && !n.FULL_MONTH_NAME_DICTIONARY[r]) return null;
        let a = e.createParsingResult(t.index + (t[1] || "").length, t.index + t[0].length);
        (a.start.imply("day", 1), a.start.addTag("parser/ENMonthNameParser"));
        let s = n.MONTH_DICTIONARY[r];
        if ((a.start.assign("month", s), t[3])) {
            let e = (0, o.parseYear)(t[3]);
            a.start.assign("year", e);
        } else {
            let t = (0, i.findYearClosestToRef)(e.refDate, 1, s);
            a.start.imply("year", t);
        }
        return a;
    }
}
t.default = u;
