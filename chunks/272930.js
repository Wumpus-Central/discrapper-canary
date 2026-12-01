Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(687204),
    a = r(687204),
    o = r(798401),
    s = r(167385),
    l = RegExp(
        `(?:am\\s*?)?(?:den\\s*?)?([0-9]{1,2})\\.(?:\\s*(?:bis(?:\\s*(?:am|zum))?|\\-|\\\u{2013}|\\s)\\s*([0-9]{1,2})\\.?)?\\s*(${(0, o.matchAnyPattern)(i.MONTH_DICTIONARY)})(?:(?:-|/|,?\\s*)(${a.YEAR_PATTERN}(?![^\\s]\\d)))?(?=\\W|$)`,
        "i",
    );
class u extends s.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return l;
    }
    innerExtract(e, t) {
        let r = e.createParsingResult(t.index, t[0]),
            o = i.MONTH_DICTIONARY[t[3].toLowerCase()],
            s = parseInt(t[1]);
        if (s > 31) return ((t.index = t.index + t[1].length), null);
        if ((r.start.assign("month", o), r.start.assign("day", s), t[4])) {
            let e = (0, a.parseYear)(t[4]);
            r.start.assign("year", e);
        } else {
            let t = (0, n.findYearClosestToRef)(e.refDate, s, o);
            r.start.imply("year", t);
        }
        if (t[2]) {
            let e = parseInt(t[2]);
            ((r.end = r.start.clone()), r.end.assign("day", e));
        }
        return r;
    }
}
t.default = u;
