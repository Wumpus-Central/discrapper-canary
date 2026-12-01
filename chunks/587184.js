Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(115004),
    a = r(535490),
    o = RegExp(
        "(?:(\u5348\u524D|\u5348\u5F8C|A.M.|P.M.|AM|PM))?(?:[\\s,\uFF0C\u3001]*)(?:([0-9\uFF10-\uFF19]+|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u6642(?!\u9593)|:|\uFF1A)(?:\\s*)([0-9\uFF10-\uFF19]+|\u534A|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u5206|:|\uFF1A)?(?:\\s*)([0-9\uFF10-\uFF19]+|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u79D2)?)(?:\\s*(A.M.|P.M.|AM?|PM?))?",
        "i",
    ),
    s = RegExp(
        "(?:^\\s*(?:\u304B\u3089|\\-|\\\u2013|\\\uFF0D|\\~|\\\u301C)\\s*)(?:(\u5348\u524D|\u5348\u5F8C|A.M.|P.M.|AM|PM))?(?:[\\s,\uFF0C\u3001]*)(?:([0-9\uFF10-\uFF19]+|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u6642|:|\uFF1A)(?:\\s*)([0-9\uFF10-\uFF19]+|\u534A|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u5206|:|\uFF1A)?(?:\\s*)([0-9\uFF10-\uFF19]+|[" +
            Object.keys(a.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u79D2)?)(?:\\s*(A.M.|P.M.|AM?|PM?))?",
        "i",
    );
class l extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return o;
    }
    innerExtract(e, t) {
        var r, n;
        if (t.index > 0 && e.text[t.index - 1].match(/\w/)) return null;
        let a = e.createParsingResult(t.index, t[0]);
        return ((a.start = u(e, t[2], t[3], t[4], null != (r = t[1]) ? r : t[5])), a.start)
            ? (t = s.exec(e.text.substring(a.index + a.text.length)))
                ? ((a.text = a.text + t[0]), (a.end = u(e, t[2], t[3], t[4], null != (n = t[1]) ? n : t[5])), a.end)
                    ? (!a.end.isCertain("meridiem") &&
                          a.start.isCertain("meridiem") &&
                          (a.end.imply("meridiem", a.start.get("meridiem")),
                          a.start.get("meridiem") === i.Meridiem.PM &&
                              (a.start.get("hour") - 12 > a.end.get("hour")
                                  ? a.end.imply("meridiem", i.Meridiem.AM)
                                  : 12 > a.end.get("hour") && a.end.assign("hour", a.end.get("hour") + 12))),
                      a.end.date().getTime() < a.start.date().getTime() && a.end.imply("day", a.end.get("day") + 1),
                      a)
                    : null
                : a
            : ((t.index += t[0].length), null);
    }
}
function u(e, t, r, n, o) {
    let s = 0,
        l = -1,
        u = e.createParsingComponents();
    if ((isNaN((s = parseInt((0, a.toHankaku)(t)))) && (s = (0, a.jaStringToNumber)(t)), s > 24)) return null;
    if (r) {
        let e;
        if (
            ("\u534A" === r ? (e = 30) : isNaN((e = parseInt((0, a.toHankaku)(r)))) && (e = (0, a.jaStringToNumber)(r)),
            e >= 60)
        )
            return null;
        u.assign("minute", e);
    }
    if (n) {
        let e = parseInt((0, a.toHankaku)(n));
        if ((isNaN(e) && (e = (0, a.jaStringToNumber)(n)), e >= 60)) return null;
        u.assign("second", e);
    }
    if (o) {
        if (s > 12) return null;
        "\u5348\u524D" === o || "a" === o[0].toLowerCase()
            ? ((l = i.Meridiem.AM), 12 === s && (s = 0))
            : ("\u5348\u5F8C" === o || "p" === o[0].toLowerCase()) && ((l = i.Meridiem.PM), 12 != s && (s += 12));
    }
    return (
        u.assign("hour", s),
        l >= 0
            ? u.assign("meridiem", l)
            : s < 12
              ? u.imply("meridiem", i.Meridiem.AM)
              : u.imply("meridiem", i.Meridiem.PM),
        u
    );
}
t.default = l;
