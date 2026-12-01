Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(535490),
    i = r(855616),
    a = RegExp("(?:\\(|\\\uFF08)(?<weekday>" + Object.keys(n.WEEKDAY_OFFSET).join("|") + ")(?:\\)|\\\uFF09)", "i");
t.default = class {
    pattern() {
        return a;
    }
    extract(e, t) {
        let r = t.groups.weekday,
            a = n.WEEKDAY_OFFSET[r];
        return void 0 === a ? null : (0, i.createParsingComponentsAtWeekday)(e.reference, a);
    }
};
