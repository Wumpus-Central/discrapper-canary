t.createParsingComponentsAtWeekday = function (e, t, r) {
    let s = (function (e, t, r) {
            let i = e.getDay();
            switch (r) {
                case "this":
                    return a(e, t);
                case "last":
                    return o(e, t);
                case "next":
                    if (i == n.Weekday.SUNDAY) return t == n.Weekday.SUNDAY ? 7 : t;
                    if (i == n.Weekday.SATURDAY) {
                        if (t == n.Weekday.SATURDAY) return 7;
                        if (t == n.Weekday.SUNDAY) return 8;
                        return 1 + t;
                    }
                    if (t < i && t != n.Weekday.SUNDAY) return a(e, t);
                    return a(e, t) + 7;
            }
            return (function (e, t) {
                let r = o(e, t),
                    n = a(e, t);
                return n < -r ? n : r;
            })(e, t);
        })(e.getDateWithAdjustedTimezone(), t, r),
        l = new i.ParsingComponents(e);
    return ((l = l.addDurationAsImplied({ day: s })).assign("weekday", t), l);
};
let n = r(115004),
    i = r(115835);
function a(e, t) {
    let r = t - e.getDay();
    return (r < 0 && (r += 7), r);
}
function o(e, t) {
    let r = t - e.getDay();
    return (r >= 0 && (r -= 7), r);
}
