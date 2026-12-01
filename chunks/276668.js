Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(41943),
    a = r(41943),
    o = r(41943),
    s = r(798401),
    l = r(569370);
class u extends l.AbstractParserWithLeftRightBoundaryChecking {
    innerPatternString(e) {
        return `(?:\u{437}|\u{456}\u{437})?\\s*(${o.ORDINAL_NUMBER_PATTERN})(?:\\s{0,3}(?:\u{43F}\u{43E}|-|\u{2013}|\u{434}\u{43E})?\\s{0,3}(${o.ORDINAL_NUMBER_PATTERN}))?(?:-|\\/|\\s{0,3}(?:of)?\\s{0,3})(${(0, s.matchAnyPattern)(i.MONTH_DICTIONARY)})(?:(?:-|\\/|,?\\s{0,3})(${a.YEAR_PATTERN}(?![^\\s]\\d)))?`;
    }
    innerExtract(e, t) {
        let r = e.createParsingResult(t.index, t[0]),
            s = i.MONTH_DICTIONARY[t[3].toLowerCase()],
            l = (0, o.parseOrdinalNumberPattern)(t[1]);
        if (l > 31) return ((t.index = t.index + t[1].length), null);
        if ((r.start.assign("month", s), r.start.assign("day", l), t[4])) {
            let e = (0, a.parseYearPattern)(t[4]);
            r.start.assign("year", e);
        } else {
            let t = (0, n.findYearClosestToRef)(e.reference.instant, l, s);
            r.start.imply("year", t);
        }
        if (t[2]) {
            let e = (0, o.parseOrdinalNumberPattern)(t[2]);
            ((r.end = r.start.clone()), r.end.assign("day", e));
        }
        return r;
    }
}
t.default = u;
