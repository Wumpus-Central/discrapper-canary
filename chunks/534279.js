Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(41943),
    i = r(574253),
    a = r(798401),
    o = r(41943),
    s = r(569370);
class l extends s.AbstractParserWithLeftBoundaryChecking {
    innerPatternString(e) {
        return `((?:\u{432}|\u{443})\\s*)?(${(0, a.matchAnyPattern)(n.MONTH_DICTIONARY)})\\s*(?:[,-]?\\s*(${o.YEAR_PATTERN})?)?(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase();
        if (t[0].length <= 3 && !n.FULL_MONTH_NAME_DICTIONARY[r]) return null;
        let a = e.createParsingResult(t.index, t.index + t[0].length);
        a.start.imply("day", 1);
        let s = n.MONTH_DICTIONARY[r];
        if ((a.start.assign("month", s), t[3])) {
            let e = (0, o.parseYearPattern)(t[3]);
            a.start.assign("year", e);
        } else {
            let t = (0, i.findYearClosestToRef)(e.reference.instant, 1, s);
            a.start.imply("year", t);
        }
        return a;
    }
}
t.default = l;
