Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(535490),
    i = r(855616),
    a = RegExp(
        "((?<prefix>\u524D\u306E|\u6B21\u306E|\u4ECA\u9031))?(?<weekday>" +
            Object.keys(n.WEEKDAY_OFFSET).join("|") +
            ")(?:\u66DC\u65E5|\u66DC)",
        "i",
    );
t.default = class {
    pattern() {
        return a;
    }
    extract(e, t) {
        let r = t.groups.weekday,
            a = n.WEEKDAY_OFFSET[r];
        if (void 0 === a) return null;
        let o = t.groups.prefix || "",
            s = null;
        return (
            o.match(/\u524d\u306e/)
                ? (s = "last")
                : o.match(/\u6b21\u306e/)
                  ? (s = "next")
                  : o.match(/\u4eca\u9031/) && (s = "this"),
            (0, i.createParsingComponentsAtWeekday)(e.reference, a, s)
        );
    }
};
