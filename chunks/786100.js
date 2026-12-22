Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(167385),
    i = r(249869),
    a = RegExp(
        "(?:\u7531|\u5F9E|\u81EA)?(?:(\u4ECA|\u660E|\u524D|\u5927\u524D|\u5F8C|\u5927\u5F8C|\u807D|\u6628|\u5C0B|\u7434)(\u65E9|\u671D|\u665A)|(\u4E0A(?:\u5348|\u665D)|\u671D(?:\u65E9)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348|\u665D)|\u664F(?:\u665D)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668))|(\u4ECA|\u660E|\u524D|\u5927\u524D|\u5F8C|\u5927\u5F8C|\u807D|\u6628|\u5C0B|\u7434)(?:\u65E5|\u5929)(?:[\\s,\uFF0C]*)(?:(\u4E0A(?:\u5348|\u665D)|\u671D(?:\u65E9)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348|\u665D)|\u664F(?:\u665D)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668)))?)?(?:[\\s,\uFF0C]*)(?:(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u9EDE|\u6642|:|\uFF1A)(?:\\s*)(\\d+|\u534A|\u6B63|\u6574|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u5206|:|\uFF1A)?(?:\\s*)(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)?(?:\\s*)(?:\u79D2)?)(?:\\s*(A.M.|P.M.|AM?|PM?))?",
        "i",
    ),
    o = RegExp(
        "(?:^\\s*(?:\u5230|\u81F3|\\-|\\\u2013|\\~|\\\u301C)\\s*)(?:(\u4ECA|\u660E|\u524D|\u5927\u524D|\u5F8C|\u5927\u5F8C|\u807D|\u6628|\u5C0B|\u7434)(\u65E9|\u671D|\u665A)|(\u4E0A(?:\u5348|\u665D)|\u671D(?:\u65E9)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348|\u665D)|\u664F(?:\u665D)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668))|(\u4ECA|\u660E|\u524D|\u5927\u524D|\u5F8C|\u5927\u5F8C|\u807D|\u6628|\u5C0B|\u7434)(?:\u65E5|\u5929)(?:[\\s,\uFF0C]*)(?:(\u4E0A(?:\u5348|\u665D)|\u671D(?:\u65E9)|\u65E9(?:\u4E0A)|\u4E0B(?:\u5348|\u665D)|\u664F(?:\u665D)|\u665A(?:\u4E0A)|\u591C(?:\u665A)?|\u4E2D(?:\u5348)|\u51CC(?:\u6668)))?)?(?:[\\s,\uFF0C]*)(?:(\\d+|[" +
            Object.keys(i.NUMBER).join("") +
            "]+)(?:\\s*)(?:\u9EDE|\u6642|:|\uFF1A)(?:\\s*)(\\d+|\u534A|\u6B63|\u6574|[" +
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
            ("\u660E" == i || "\u807D" == i
                ? e.refDate.getHours() > 1 && n.setDate(n.getDate() + 1)
                : "\u6628" == i || "\u5C0B" == i || "\u7434" == i
                  ? n.setDate(n.getDate() - 1)
                  : "\u524D" == i
                    ? n.setDate(n.getDate() - 2)
                    : "\u5927\u524D" == i
                      ? n.setDate(n.getDate() - 3)
                      : "\u5F8C" == i
                        ? n.setDate(n.getDate() + 2)
                        : "\u5927\u5F8C" == i && n.setDate(n.getDate() + 3),
                r.start.assign("day", n.getDate()),
                r.start.assign("month", n.getMonth() + 1),
                r.start.assign("year", n.getFullYear()));
        } else if (t[4]) {
            let e = t[4];
            ("\u660E" == e || "\u807D" == e
                ? n.setDate(n.getDate() + 1)
                : "\u6628" == e || "\u5C0B" == e || "\u7434" == e
                  ? n.setDate(n.getDate() - 1)
                  : "\u524D" == e
                    ? n.setDate(n.getDate() - 2)
                    : "\u5927\u524D" == e
                      ? n.setDate(n.getDate() - 3)
                      : "\u5F8C" == e
                        ? n.setDate(n.getDate() + 2)
                        : "\u5927\u5F8C" == e && n.setDate(n.getDate() + 3),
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
            var u = parseInt(t[8]);
            if ((isNaN(u) && (u = (0, i.zhStringToNumber)(t[8])), u >= 60)) return null;
            r.start.assign("second", u);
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
            var c = t[9][0].toLowerCase();
            ("a" == c && ((l = 0), 12 == a && (a = 0)), "p" == c && ((l = 1), 12 != a && (a += 12)));
        } else if (t[2]) {
            var d = t[2][0];
            "\u671D" == d || "\u65E9" == d
                ? ((l = 0), 12 == a && (a = 0))
                : "\u665A" == d && ((l = 1), 12 != a && (a += 12));
        } else if (t[3]) {
            var f = t[3][0];
            "\u4E0A" == f || "\u671D" == f || "\u65E9" == f || "\u51CC" == f
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == f || "\u664F" == f || "\u665A" == f) && ((l = 1), 12 != a && (a += 12));
        } else if (t[5]) {
            var p = t[5][0];
            "\u4E0A" == p || "\u671D" == p || "\u65E9" == p || "\u51CC" == p
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == p || "\u664F" == p || "\u665A" == p) && ((l = 1), 12 != a && (a += 12));
        }
        (r.start.assign("hour", a),
            r.start.assign("minute", s),
            l >= 0
                ? r.start.assign("meridiem", l)
                : a < 12
                  ? r.start.imply("meridiem", 0)
                  : r.start.imply("meridiem", 1));
        let h = o.exec(e.text.substring(r.index + r.text.length));
        if (!h) return r.text.match(/^\d+$/) ? null : r;
        let m = new Date(n.getTime());
        if (((r.end = e.createParsingComponents()), h[1])) {
            let t = h[1];
            ("\u660E" == t || "\u807D" == t
                ? e.refDate.getHours() > 1 && m.setDate(m.getDate() + 1)
                : "\u6628" == t || "\u5C0B" == t || "\u7434" == t
                  ? m.setDate(m.getDate() - 1)
                  : "\u524D" == t
                    ? m.setDate(m.getDate() - 2)
                    : "\u5927\u524D" == t
                      ? m.setDate(m.getDate() - 3)
                      : "\u5F8C" == t
                        ? m.setDate(m.getDate() + 2)
                        : "\u5927\u5F8C" == t && m.setDate(m.getDate() + 3),
                r.end.assign("day", m.getDate()),
                r.end.assign("month", m.getMonth() + 1),
                r.end.assign("year", m.getFullYear()));
        } else if (h[4]) {
            let e = h[4];
            ("\u660E" == e || "\u807D" == e
                ? m.setDate(m.getDate() + 1)
                : "\u6628" == e || "\u5C0B" == e || "\u7434" == e
                  ? m.setDate(m.getDate() - 1)
                  : "\u524D" == e
                    ? m.setDate(m.getDate() - 2)
                    : "\u5927\u524D" == e
                      ? m.setDate(m.getDate() - 3)
                      : "\u5F8C" == e
                        ? m.setDate(m.getDate() + 2)
                        : "\u5927\u5F8C" == e && m.setDate(m.getDate() + 3),
                r.end.assign("day", m.getDate()),
                r.end.assign("month", m.getMonth() + 1),
                r.end.assign("year", m.getFullYear()));
        } else
            (r.end.imply("day", m.getDate()),
                r.end.imply("month", m.getMonth() + 1),
                r.end.imply("year", m.getFullYear()));
        if (((a = 0), (s = 0), (l = -1), h[8])) {
            let e = parseInt(h[8]);
            if ((isNaN(e) && (e = (0, i.zhStringToNumber)(h[8])), e >= 60)) return null;
            r.end.assign("second", e);
        }
        if (
            (isNaN((a = parseInt(h[6]))) && (a = (0, i.zhStringToNumber)(h[6])),
            h[7]
                ? "\u534A" == h[7]
                    ? (s = 30)
                    : "\u6B63" == h[7] || "\u6574" == h[7]
                      ? (s = 0)
                      : isNaN((s = parseInt(h[7]))) && (s = (0, i.zhStringToNumber)(h[7]))
                : a > 100 && ((s = a % 100), (a = Math.floor(a / 100))),
            s >= 60 || a > 24)
        )
            return null;
        if ((a >= 12 && (l = 1), h[9])) {
            if (a > 12) return null;
            var c = h[9][0].toLowerCase();
            ("a" == c && ((l = 0), 12 == a && (a = 0)),
                "p" == c && ((l = 1), 12 != a && (a += 12)),
                r.start.isCertain("meridiem") ||
                    (0 == l
                        ? (r.start.imply("meridiem", 0), 12 == r.start.get("hour") && r.start.assign("hour", 0))
                        : (r.start.imply("meridiem", 1),
                          12 != r.start.get("hour") && r.start.assign("hour", r.start.get("hour") + 12))));
        } else if (h[2]) {
            var d = h[2][0];
            "\u671D" == d || "\u65E9" == d
                ? ((l = 0), 12 == a && (a = 0))
                : "\u665A" == d && ((l = 1), 12 != a && (a += 12));
        } else if (h[3]) {
            var f = h[3][0];
            "\u4E0A" == f || "\u671D" == f || "\u65E9" == f || "\u51CC" == f
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == f || "\u664F" == f || "\u665A" == f) && ((l = 1), 12 != a && (a += 12));
        } else if (h[5]) {
            var p = h[5][0];
            "\u4E0A" == p || "\u671D" == p || "\u65E9" == p || "\u51CC" == p
                ? ((l = 0), 12 == a && (a = 0))
                : ("\u4E0B" == p || "\u664F" == p || "\u665A" == p) && ((l = 1), 12 != a && (a += 12));
        }
        return (
            (r.text = r.text + h[0]),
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
