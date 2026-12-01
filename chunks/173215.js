Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(115835),
    a = r(167385),
    o = r(798401),
    s = RegExp(
        `(this|last|past|next|after\\s*this)\\s*(${(0, o.matchAnyPattern)(n.TIME_UNIT_DICTIONARY)})(?=\\s*)(?=\\W|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return s;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            a = t[2].toLowerCase(),
            o = n.TIME_UNIT_DICTIONARY[a];
        if ("next" == r || r.startsWith("after")) {
            let t = {};
            return ((t[o] = 1), i.ParsingComponents.createRelativeFromReference(e.reference, t));
        }
        if ("last" == r || "past" == r) {
            let t = {};
            return ((t[o] = -1), i.ParsingComponents.createRelativeFromReference(e.reference, t));
        }
        let s = e.createParsingComponents(),
            l = new Date(e.reference.instant.getTime());
        return (
            a.match(/week/i)
                ? (l.setDate(l.getDate() - l.getDay()),
                  s.imply("day", l.getDate()),
                  s.imply("month", l.getMonth() + 1),
                  s.imply("year", l.getFullYear()))
                : a.match(/month/i)
                  ? (l.setDate(1),
                    s.imply("day", l.getDate()),
                    s.assign("year", l.getFullYear()),
                    s.assign("month", l.getMonth() + 1))
                  : a.match(/year/i) &&
                    (l.setDate(1),
                    l.setMonth(0),
                    s.imply("day", l.getDate()),
                    s.imply("month", l.getMonth() + 1),
                    s.assign("year", l.getFullYear())),
            s
        );
    }
}
t.default = l;
