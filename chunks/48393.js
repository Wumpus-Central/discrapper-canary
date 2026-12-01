Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(793277),
    a = r(793277),
    o = r(793277),
    s = r(798401),
    l = r(167385),
    u = RegExp(
        `(?:on\\s*?)?(${a.ORDINAL_NUMBER_PATTERN})(?:\\s*(?:tot|\\-|\\\u{2013}|until|through|till|\\s)\\s*(${a.ORDINAL_NUMBER_PATTERN}))?(?:-|/|\\s*(?:of)?\\s*)(` +
            (0, s.matchAnyPattern)(i.MONTH_DICTIONARY) +
            ")(?:(?:-|/|,?\\s*)" +
            `(${o.YEAR_PATTERN}(?![^\\s]\\d))` +
            ")?(?=\\W|$)",
        "i",
    );
class c extends l.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return u;
    }
    innerExtract(e, t) {
        let r = i.MONTH_DICTIONARY[t[3].toLowerCase()],
            s = (0, a.parseOrdinalNumberPattern)(t[1]);
        if (s > 31) return ((t.index = t.index + t[1].length), null);
        let l = e.createParsingComponents({ day: s, month: r });
        if (t[4]) {
            let e = (0, o.parseYear)(t[4]);
            l.assign("year", e);
        } else {
            let t = (0, n.findYearClosestToRef)(e.refDate, s, r);
            l.imply("year", t);
        }
        if (!t[2]) return l;
        let u = (0, a.parseOrdinalNumberPattern)(t[2]),
            c = e.createParsingResult(t.index, t[0]);
        return ((c.start = l), (c.end = l.clone()), c.end.assign("day", u), c);
    }
}
t.default = c;
