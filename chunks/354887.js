Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(249869),
    a = RegExp(
        "(?<prefix>\u4E0A|\u4ECA|\u4E0B|\u9019|\u5462)(?:\u500B)?(?:\u661F\u671F|\u79AE\u62DC|\u9031)(?<weekday>" +
            Object.keys(i.WEEKDAY_OFFSET).join("|") +
            ")",
    );
class o extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return a;
    }
    innerExtract(e, t) {
        let r = e.createParsingResult(t.index, t[0]),
            n = t.groups.weekday,
            a = i.WEEKDAY_OFFSET[n];
        if (void 0 === a) return null;
        let o = null,
            s = t.groups.prefix;
        "\u4E0A" == s
            ? (o = "last")
            : "\u4E0B" == s
              ? (o = "next")
              : ("\u4ECA" == s || "\u9019" == s || "\u5462" == s) && (o = "this");
        let l = new Date(e.refDate.getTime()),
            u = !1,
            c = l.getDay();
        if ("last" == o || "past" == o) (l.setDate(l.getDate() + (a - 7 - c)), (u = !0));
        else if ("next" == o) (l.setDate(l.getDate() + (a + 7 - c)), (u = !0));
        else if ("this" == o) l.setDate(l.getDate() + (a - c));
        else {
            let e = a - c;
            (Math.abs(e - 7) < Math.abs(e) && (e -= 7),
                Math.abs(e + 7) < Math.abs(e) && (e += 7),
                l.setDate(l.getDate() + e));
        }
        return (
            r.start.assign("weekday", a),
            u
                ? (r.start.assign("day", l.getDate()),
                  r.start.assign("month", l.getMonth() + 1),
                  r.start.assign("year", l.getFullYear()))
                : (r.start.imply("day", l.getDate()),
                  r.start.imply("month", l.getMonth() + 1),
                  r.start.imply("year", l.getFullYear())),
            r
        );
    }
}
t.default = o;
