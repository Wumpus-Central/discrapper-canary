Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(628403),
    a = r(801092),
    o = RegExp(
        "(\\d+|[" +
            Object.keys(a.NUMBER).join("") +
            "]+|\u534A|\u51E0)(?:\\s*)(?:\u4E2A)?(\u79D2(?:\u949F)?|\u5206\u949F|\u5C0F\u65F6|\u949F|\u65E5|\u5929|\u661F\u671F|\u793C\u62DC|\u6708|\u5E74)(?:(?:\u4E4B|\u8FC7)?\u540E|(?:\u4E4B)?\u5185)",
        "i",
    );
class s extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return o;
    }
    innerExtract(e, t) {
        let r = e.createParsingResult(t.index, t[0]),
            n = parseInt(t[1]);
        if ((isNaN(n) && (n = (0, a.zhStringToNumber)(t[1])), isNaN(n))) {
            let e = t[1];
            if ("\u51E0" === e) n = 3;
            else {
                if ("\u534A" !== e) return null;
                n = 0.5;
            }
        }
        let o = {},
            s = t[2][0];
        if (s.match(/[\u65e5\u5929\u661f\u793c\u6708\u5e74]/)) {
            "\u65E5" == s || "\u5929" == s
                ? (o.day = n)
                : "\u661F" == s || "\u793C" == s
                  ? (o.week = n)
                  : "\u6708" == s
                    ? (o.month = n)
                    : "\u5E74" == s && (o.year = n);
            let t = (0, i.addDuration)(e.refDate, o);
            return (
                r.start.assign("year", t.getFullYear()),
                r.start.assign("month", t.getMonth() + 1),
                r.start.assign("day", t.getDate()),
                r
            );
        }
        "\u79D2" == s
            ? (o.second = n)
            : "\u5206" == s
              ? (o.minute = n)
              : ("\u5C0F" == s || "\u949F" == s) && (o.hour = n);
        let l = (0, i.addDuration)(e.refDate, o);
        return (
            r.start.imply("year", l.getFullYear()),
            r.start.imply("month", l.getMonth() + 1),
            r.start.imply("day", l.getDate()),
            r.start.assign("hour", l.getHours()),
            r.start.assign("minute", l.getMinutes()),
            r.start.assign("second", l.getSeconds()),
            r
        );
    }
}
t.default = s;
