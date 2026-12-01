Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(115004),
    a = r(767130);
class o extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return /(gisteren|morgen|van)(ochtend|middag|namiddag|avond|nacht)(?=\W|$)/i;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            n = t[2].toLowerCase(),
            o = e.createParsingComponents(),
            s = e.refDate;
        switch (r) {
            case "gisteren":
                let l = new Date(s.getTime());
                (l.setDate(l.getDate() - 1), (0, a.assignSimilarDate)(o, l));
                break;
            case "van":
                (0, a.assignSimilarDate)(o, s);
                break;
            case "morgen":
                let u = new Date(s.getTime());
                (u.setDate(u.getDate() + 1), (0, a.assignSimilarDate)(o, u), (0, a.implySimilarTime)(o, u));
        }
        switch (n) {
            case "ochtend":
                (o.imply("meridiem", i.Meridiem.AM), o.imply("hour", 6));
                break;
            case "middag":
                (o.imply("meridiem", i.Meridiem.AM), o.imply("hour", 12));
                break;
            case "namiddag":
                (o.imply("meridiem", i.Meridiem.PM), o.imply("hour", 15));
                break;
            case "avond":
                (o.imply("meridiem", i.Meridiem.PM), o.imply("hour", 20));
        }
        return o;
    }
}
t.default = o;
