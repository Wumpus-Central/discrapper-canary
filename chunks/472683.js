Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(40840),
    a = r(40840),
    o = r(40840),
    s = r(798401),
    l = r(167385),
    u = RegExp(
        `(${(0, s.matchAnyPattern)(i.MONTH_DICTIONARY)})(?:-|/|\\s*,?\\s*)(${a.ORDINAL_NUMBER_PATTERN})(?!\\s*(?:am|pm))\\s*(?:(?:to|\\-)\\s*(${a.ORDINAL_NUMBER_PATTERN})\\s*)?(?:(?:-|/|\\s*,\\s*|\\s+)(${o.YEAR_PATTERN}))?(?=\\W|$)(?!\\:\\d)`,
        "i",
    );
class c extends l.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.shouldSkipYearLikeDate = e));
    }
    innerPattern() {
        return u;
    }
    innerExtract(e, t) {
        let r = i.MONTH_DICTIONARY[t[1].toLowerCase()],
            s = (0, a.parseOrdinalNumberPattern)(t[2]);
        if (s > 31 || (this.shouldSkipYearLikeDate && !t[3] && !t[4] && t[2].match(/^2[0-5]$/))) return null;
        let l = e.createParsingComponents({ day: s, month: r }).addTag("parser/ENMonthNameMiddleEndianParser");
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
