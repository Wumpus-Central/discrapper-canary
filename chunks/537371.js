Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(793277),
    i = r(574253),
    a = r(798401),
    o = r(793277),
    s = r(167385),
    l = RegExp(
        `(${(0, a.matchAnyPattern)(n.MONTH_DICTIONARY)})\\s*(?:[,-]?\\s*(${o.YEAR_PATTERN})?)?(?=[^\\s\\w]|\\s+[^0-9]|\\s+$|$)`,
        "i",
    );
class u extends s.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return l;
    }
    innerExtract(e, t) {
        let r = e.createParsingComponents();
        r.imply("day", 1);
        let a = t[1],
            s = n.MONTH_DICTIONARY[a.toLowerCase()];
        if ((r.assign("month", s), t[2])) {
            let e = (0, o.parseYear)(t[2]);
            r.assign("year", e);
        } else {
            let t = (0, i.findYearClosestToRef)(e.refDate, 1, s);
            r.imply("year", t);
        }
        return r;
    }
}
t.default = u;
