Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(858197),
    i = r(167385),
    a = r(767130),
    o = /(?:questo|questa)?\s{0,3}(mattina|pomeriggio|sera|notte|mezzanotte|mezzogiorno)(?=\W|$)/i;
class s extends i.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return o;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            i = e.createParsingComponents();
        switch (t[1].toLowerCase()) {
            case "pomeriggio":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 15));
                break;
            case "sera":
            case "notte":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 20));
                break;
            case "mezzanotte":
                let o = new Date(r.getTime());
                (o.setDate(o.getDate() + 1),
                    (0, a.assignSimilarDate)(i, o),
                    (0, a.implySimilarTime)(i, o),
                    i.imply("hour", 0),
                    i.imply("minute", 0),
                    i.imply("second", 0));
                break;
            case "mattina":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 6));
                break;
            case "mezzogiorno":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 12));
        }
        return i;
    }
}
t.default = s;
