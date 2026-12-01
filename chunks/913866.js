Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(115004),
    i = r(167385),
    a = r(767130);
class o extends i.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return /(deze)?\s*(namiddag|avond|middernacht|ochtend|middag|'s middags|'s avonds|'s ochtends)(?=\W|$)/i;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            i = e.createParsingComponents();
        switch (
            ("deze" === t[1] &&
                (i.assign("day", e.refDate.getDate()),
                i.assign("month", e.refDate.getMonth() + 1),
                i.assign("year", e.refDate.getFullYear())),
            t[2].toLowerCase())
        ) {
            case "namiddag":
            case "'s namiddags":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 15));
                break;
            case "avond":
            case "'s avonds'":
                (i.imply("meridiem", n.Meridiem.PM), i.imply("hour", 20));
                break;
            case "middernacht":
                let o = new Date(r.getTime());
                (o.setDate(o.getDate() + 1),
                    (0, a.assignSimilarDate)(i, o),
                    (0, a.implySimilarTime)(i, o),
                    i.imply("hour", 0),
                    i.imply("minute", 0),
                    i.imply("second", 0));
                break;
            case "ochtend":
            case "'s ochtends":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 6));
                break;
            case "middag":
            case "'s middags":
                (i.imply("meridiem", n.Meridiem.AM), i.imply("hour", 12));
        }
        return i;
    }
}
t.default = o;
