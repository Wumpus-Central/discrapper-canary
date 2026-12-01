Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(115004),
    i = RegExp(
        "(^|\\s|T)(?:(?:[\xe0a])\\s*)?(\\d{1,2})(?:h|:)?(?:(\\d{1,2})(?:m|:)?)?(?:(\\d{1,2})(?:s|:)?)?(?:\\s*(A\\.M\\.|P\\.M\\.|AM?|PM?))?(?=\\W|$)",
        "i",
    ),
    a = RegExp(
        "^\\s*(\\-|\\\u2013|\\~|\\\u301C|[\xe0a]|\\?)\\s*(\\d{1,2})(?:h|:)?(?:(\\d{1,2})(?:m|:)?)?(?:(\\d{1,2})(?:s|:)?)?(?:\\s*(A\\.M\\.|P\\.M\\.|AM?|PM?))?(?=\\W|$)",
        "i",
    );
t.default = class e {
    pattern(e) {
        return i;
    }
    extract(t, r) {
        let n = t.createParsingResult(r.index + r[1].length, r[0].substring(r[1].length));
        if (n.text.match(/^\d{4}$/) || ((n.start = e.extractTimeComponent(n.start.clone(), r)), !n.start))
            return ((r.index += r[0].length), null);
        let i = t.text.substring(r.index + r[0].length),
            o = a.exec(i);
        return (o && ((n.end = e.extractTimeComponent(n.start.clone(), o)), n.end && (n.text += o[0])), n);
    }
    static extractTimeComponent(e, t) {
        let r = 0,
            i = 0,
            a = null;
        if (((r = parseInt(t[2])), null != t[3] && (i = parseInt(t[3])), i >= 60 || r > 24)) return null;
        if ((r >= 12 && (a = n.Meridiem.PM), null != t[5])) {
            if (r > 12) return null;
            let e = t[5][0].toLowerCase();
            ("a" == e && ((a = n.Meridiem.AM), 12 == r && (r = 0)),
                "p" == e && ((a = n.Meridiem.PM), 12 != r && (r += 12)));
        }
        if (
            (e.assign("hour", r),
            e.assign("minute", i),
            null !== a
                ? e.assign("meridiem", a)
                : r < 12
                  ? e.imply("meridiem", n.Meridiem.AM)
                  : e.imply("meridiem", n.Meridiem.PM),
            null != t[4])
        ) {
            let r = parseInt(t[4]);
            if (r >= 60) return null;
            e.assign("second", r);
        }
        return e;
    }
};
