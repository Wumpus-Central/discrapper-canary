Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(801092),
    a = RegExp("(?:\u661F\u671F|\u793C\u62DC|\u5468)(?<weekday>" + Object.keys(i.WEEKDAY_OFFSET).join("|") + ")");
class o extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return a;
    }
    innerExtract(e, t) {
        let r = e.createParsingResult(t.index, t[0]),
            n = t.groups.weekday,
            a = i.WEEKDAY_OFFSET[n];
        if (void 0 === a) return null;
        let o = new Date(e.refDate.getTime()),
            s = a - o.getDay();
        return (
            Math.abs(s - 7) < Math.abs(s) && (s -= 7),
            Math.abs(s + 7) < Math.abs(s) && (s += 7),
            o.setDate(o.getDate() + s),
            r.start.assign("weekday", a),
            r.start.imply("day", o.getDate()),
            r.start.imply("month", o.getMonth() + 1),
            r.start.imply("year", o.getFullYear()),
            r
        );
    }
}
t.default = o;
