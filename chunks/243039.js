Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(474726),
    a = r(474726),
    o = r(474726),
    s = r(798401),
    l = r(167385),
    u = RegExp(
        `(${(0, s.matchAnyPattern)(i.MONTH_DICTIONARY)})(?:-|/|\\s*,?\\s*)(${a.ORDINAL_NUMBER_PATTERN})(?!\\s*(?:am|pm))\\s*(?:(?:al|\\-|\\alle|\\del|\\s)\\s*(${a.ORDINAL_NUMBER_PATTERN})\\s*)?(?:(?:-|/|\\s*,?\\s*)(${o.YEAR_PATTERN}))?(?=\\W|$)(?!\\:\\d)`,
        "i",
    );
class c extends l.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return u;
    }
    innerExtract(e, t) {
        let r = i.MONTH_DICTIONARY[t[1].toLowerCase()],
            s = (0, a.parseOrdinalNumberPattern)(t[2]);
        if (s > 31) return null;
        let l = e.createParsingComponents({ day: s, month: r });
        if (t[4]) {
            let e = (0, o.parseYear)(t[4]);
            l.assign("year", e);
        } else {
            let t = (0, n.findYearClosestToRef)(e.refDate, s, r);
            l.imply("year", t);
        }
        if (!t[3]) return l;
        let u = (0, a.parseOrdinalNumberPattern)(t[3]),
            c = e.createParsingResult(t.index, t[0]);
        return ((c.start = l), (c.end = l.clone()), c.end.assign("day", u), c);
    }
}
t.default = c;
