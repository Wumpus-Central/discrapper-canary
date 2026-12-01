Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(801092),
    a = RegExp(
        "(?:\u4ECE|\u81EA)?(?:(\u4ECA|\u660E|\u524D|\u5927\u524D|\u540E|\u5927\u540E|\u6628)(\u65E9|\u671D|\u665A)|(\u4E0A(?:\u5348)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668))|(\u4ECA|\u660E|\u524D|\u5927\u524D|\u540E|\u5927\u540E|\u6628)(?:\u65E5|\u5929)(?:[\\s,\uFF0C]*)(?:(\u4E0A(?:\u5348)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668)))?)?(?:[\\s,\uFF0C]*)(?:(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u70B9|\u65F6|:|\uFF1A)(?:\\s*)(\\d+|\u534A|\u6B63|\u6574|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u5206|:|\uFF1A)?(?:\\s*)(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u79D2)?)(?:\\s*(A.M.|P.M.|AM?|PM?))?",
        "i",
    ),
    o = RegExp(
        "(?:^\\s*(?:\u5230|\u81F3|\\-|\\\u2013|\\~|\\\u301C)\\s*)(?:(\u4ECA|\u660E|\u524D|\u5927\u524D|\u540E|\u5927\u540E|\u6628)(\u65E9|\u671D|\u665A)|(\u4E0A(?:\u5348)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668))|(\u4ECA|\u660E|\u524D|\u5927\u524D|\u540E|\u5927\u540E|\u6628)(?:\u65E5|\u5929)(?:[\\s,\uFF0C]*)(?:(\u4E0A(?:\u5348)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668)))?)?(?:[\\s,\uFF0C]*)(?:(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u70B9|\u65F6|:|\uFF1A)(?:\\s*)(\\d+|\u534A|\u6B63|\u6574|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u5206|:|\uFF1A)?(?:\\s*)(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u79D2)?)(?:\\s*(A.M.|P.M.|AM?|PM?))?",
        "i",
    );
class s extends n.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return a;
    }
    innerExtract(e, t) {
        if (t.index > 0 && e.text[t.index - 1].match(/\w/)) return null;
        let r = e.createParsingResult(t.index, t[0]),
            n = new Date(e.refDate.getTime());
        if (t[1]) {
            let i = t[1];
            ("\u660E" == i
                ? e.refDate.getHours() > 1 && n.setDate(n.getDate() + 1)
                : "\u6628" == i
                  ? n.setDate(n.getDate() - 1)
                  : "\u524D" == i
                    ? n.setDate(n.getDate() - 2)
                    : "\u5927\u524D" == i
                      ? n.setDate(n.getDate() - 3)
                      : "\u540E" == i
                        ? n.setDate(n.getDate() + 2)
                        : "\u5927\u540E" == i && n.setDate(n.getDate() + 3),
                r.start.assign("day", n.getDate()),
                r.start.assign("month", n.getMonth() + 1),
                r.start.assign("year", n.getFullYear()));
        } else if (t[4]) {
            let e = t[4];
            ("\u660E" == e
                ? n.setDate(n.getDate() + 1)
                : "\u6628" == e
                  ? n.setDate(n.getDate() - 1)
                  : "\u524D" == e
                    ? n.setDate(n.getDate() - 2)
                    : "\u5927\u524D" == e
                      ? n.setDate(n.getDate() - 3)
                      : "\u540E" == e
                        ? n.setDate(n.getDate() + 2)
                        : "\u5927\u540E" == e && n.setDate(n.getDate() + 3),
                r.start.assign("day", n.getDate()),
                r.start.assign("month", n.getMonth() + 1),
                r.start.assign("year", n.getFullYear()));
        } else
            (r.start.imply("day", n.getDate()),
                r.start.imply("month", n.getMonth() + 1),
                r.start.imply("year", n.getFullYear()));
        let a = 0,
            s = 0,
            l = -1;
        if (t[8]) {
            let e = parseInt(t[8]);
            if ((isNaN(e) && (e = (0, i.zhStringToNumber)(t[8])), e >= 60)) return null;
            r.start.assign("second", e);
        }
        if (
            (isNaN((a = parseInt(t[6]))) && (a = (0, i.zhStringToNumber)(t[6])),
            t[7]
                ? "\u534A" == t[7]
                    ? (s = 30)
                    : "\u6B63" == t[7] || "\u6574" == t[7]
                      ? (s = 0)
                      : isNaN((s = parseInt(t[7]))) && (s = (0, i.zhStringToNumber)(t[7]))
                : a > 100 && ((s = a % 100), (a = Math.floor(a / 100))),
            s >= 60 || a > 24)
        )
            return null;
        if ((a >= 12 && (l = 1), t[9])) {
            if (a > 12) return null;
            let e = t[9][0].toLowerCase();
            ("a" == e && ((l = 0), 12 == a && (a = 0)), "p" == e && ((l = 1), 12 != a && (a += 12)));
        } else if (t[2]) {
            let e = t[2][0];
            "\u65E9" == e ? ((l = 0), 12 == a && (a = 0)) : "\u665A" == e && ((l = 1), 12 != a && (a += 12));
        } else if (t[3]) {
            let e = t[3][0];
            "\u4E0A" == e || "\u65E9" == e || "\u51CC" == e
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == e || "\u665A" == e) && ((l = 1), 12 != a && (a += 12));
        } else if (t[5]) {
            let e = t[5][0];
            "\u4E0A" == e || "\u65E9" == e || "\u51CC" == e
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == e || "\u665A" == e) && ((l = 1), 12 != a && (a += 12));
        }
        (r.start.assign("hour", a),
            r.start.assign("minute", s),
            l >= 0
                ? r.start.assign("meridiem", l)
                : a < 12
                  ? r.start.imply("meridiem", 0)
                  : r.start.imply("meridiem", 1));
        let u = o.exec(e.text.substring(r.index + r.text.length));
        if (!u) return r.text.match(/^\d+$/) ? null : r;
        let c = new Date(n.getTime());
        if (((r.end = e.createParsingComponents()), u[1])) {
            let t = u[1];
            ("\u660E" == t
                ? e.refDate.getHours() > 1 && c.setDate(c.getDate() + 1)
                : "\u6628" == t
                  ? c.setDate(c.getDate() - 1)
                  : "\u524D" == t
                    ? c.setDate(c.getDate() - 2)
                    : "\u5927\u524D" == t
                      ? c.setDate(c.getDate() - 3)
                      : "\u540E" == t
                        ? c.setDate(c.getDate() + 2)
                        : "\u5927\u540E" == t && c.setDate(c.getDate() + 3),
                r.end.assign("day", c.getDate()),
                r.end.assign("month", c.getMonth() + 1),
                r.end.assign("year", c.getFullYear()));
        } else if (u[4]) {
            let e = u[4];
            ("\u660E" == e
                ? c.setDate(c.getDate() + 1)
                : "\u6628" == e
                  ? c.setDate(c.getDate() - 1)
                  : "\u524D" == e
                    ? c.setDate(c.getDate() - 2)
                    : "\u5927\u524D" == e
                      ? c.setDate(c.getDate() - 3)
                      : "\u540E" == e
                        ? c.setDate(c.getDate() + 2)
                        : "\u5927\u540E" == e && c.setDate(c.getDate() + 3),
                r.end.assign("day", c.getDate()),
                r.end.assign("month", c.getMonth() + 1),
                r.end.assign("year", c.getFullYear()));
        } else
            (r.end.imply("day", c.getDate()),
                r.end.imply("month", c.getMonth() + 1),
                r.end.imply("year", c.getFullYear()));
        if (((a = 0), (s = 0), (l = -1), u[8])) {
            let e = parseInt(u[8]);
            if ((isNaN(e) && (e = (0, i.zhStringToNumber)(u[8])), e >= 60)) return null;
            r.end.assign("second", e);
        }
        if (
            (isNaN((a = parseInt(u[6]))) && (a = (0, i.zhStringToNumber)(u[6])),
            u[7]
                ? "\u534A" == u[7]
                    ? (s = 30)
                    : "\u6B63" == u[7] || "\u6574" == u[7]
                      ? (s = 0)
                      : isNaN((s = parseInt(u[7]))) && (s = (0, i.zhStringToNumber)(u[7]))
                : a > 100 && ((s = a % 100), (a = Math.floor(a / 100))),
            s >= 60 || a > 24)
        )
            return null;
        if ((a >= 12 && (l = 1), u[9])) {
            if (a > 12) return null;
            let e = u[9][0].toLowerCase();
            ("a" == e && ((l = 0), 12 == a && (a = 0)),
                "p" == e && ((l = 1), 12 != a && (a += 12)),
                r.start.isCertain("meridiem") ||
                    (0 == l
                        ? (r.start.imply("meridiem", 0), 12 == r.start.get("hour") && r.start.assign("hour", 0))
                        : (r.start.imply("meridiem", 1),
                          12 != r.start.get("hour") && r.start.assign("hour", r.start.get("hour") + 12))));
        } else if (u[2]) {
            let e = u[2][0];
            "\u65E9" == e ? ((l = 0), 12 == a && (a = 0)) : "\u665A" == e && ((l = 1), 12 != a && (a += 12));
        } else if (u[3]) {
            let e = u[3][0];
            "\u4E0A" == e || "\u65E9" == e || "\u51CC" == e
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == e || "\u665A" == e) && ((l = 1), 12 != a && (a += 12));
        } else if (u[5]) {
            let e = u[5][0];
            "\u4E0A" == e || "\u65E9" == e || "\u51CC" == e
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == e || "\u665A" == e) && ((l = 1), 12 != a && (a += 12));
        }
        return (
            (r.text = r.text + u[0]),
            r.end.assign("hour", a),
            r.end.assign("minute", s),
            l >= 0
                ? r.end.assign("meridiem", l)
                : r.start.isCertain("meridiem") && 1 == r.start.get("meridiem") && r.start.get("hour") > a
                  ? r.end.imply("meridiem", 0)
                  : a > 12 && r.end.imply("meridiem", 1),
            r.end.date().getTime() < r.start.date().getTime() && r.end.imply("day", r.end.get("day") + 1),
            r
        );
    }
}
t.default = s;
