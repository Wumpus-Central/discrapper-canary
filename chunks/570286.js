Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(115004),
    i = r(167385),
    a = r(767130);
class o extends i.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return /(?:esta\s*)?(manha|manh\xe3|tarde|meia-noite|meio-dia|noite)(?=\W|$)/i;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            i = e.createParsingComponents();
        switch (t[1].toLowerCase()) {
            case "tarde":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 15));
                break;
            case "noite":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 22));
                break;
            case "manha":
            case "manh\xe3":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 6));
                break;
            case "meia-noite":
                let o = new Date(r.getTime());
                (o.setDate(o.getDate() + 1),
                    (0, a.assignSimilarDate)(i, o),
                    (0, a.implySimilarTime)(i, o),
                    i.imply("hour", 0),
                    i.imply("minute", 0),
                    i.imply("second", 0));
                break;
            case "meio-dia":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 12));
        }
        return i;
    }
}
t.default = o;
