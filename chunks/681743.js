(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.now = function (e) {
        let t = e.getDateWithAdjustedTimezone(),
            r = new n.ParsingComponents(e, {});
        return (
            (0, i.assignSimilarDate)(r, t),
            (0, i.assignSimilarTime)(r, t),
            r.assign("timezoneOffset", e.getTimezoneOffset()),
            r.addTag("casualReference/now"),
            r
        );
    }),
    (t.today = function (e) {
        let t = e.getDateWithAdjustedTimezone(),
            r = new n.ParsingComponents(e, {});
        return (
            (0, i.assignSimilarDate)(r, t),
            (0, i.implySimilarTime)(r, t),
            r.delete("meridiem"),
            r.addTag("casualReference/today"),
            r
        );
    }),
    (t.yesterday = function (e) {
        return o(e, 1).addTag("casualReference/yesterday");
    }),
    (t.tomorrow = function (e) {
        return s(e, 1).addTag("casualReference/tomorrow");
    }),
    (t.theDayBefore = o),
    (t.theDayAfter = s),
    (t.tonight = function (e, t = 22) {
        let r = e.getDateWithAdjustedTimezone(),
            o = new n.ParsingComponents(e, {});
        return (
            (0, i.assignSimilarDate)(o, r),
            o.imply("hour", t),
            o.imply("meridiem", a.Meridiem.PM),
            o.addTag("casualReference/tonight"),
            o
        );
    }),
    (t.lastNight = function (e, t = 0) {
        let r = e.getDateWithAdjustedTimezone(),
            a = new n.ParsingComponents(e, {});
        return (
            6 > r.getHours() && (r = new Date(r.getTime() - 864e5)),
            (0, i.assignSimilarDate)(a, r),
            a.imply("hour", t),
            a
        );
    }),
    (t.evening = function (e, t = 20) {
        let r = new n.ParsingComponents(e, {});
        return (r.imply("meridiem", a.Meridiem.PM), r.imply("hour", t), r.addTag("casualReference/evening"), r);
    }),
    (t.yesterdayEvening = function (e, t = 20) {
        let r = e.getDateWithAdjustedTimezone(),
            o = new n.ParsingComponents(e, {});
        return (
            (r = new Date(r.getTime() - 864e5)),
            (0, i.assignSimilarDate)(o, r),
            o.imply("hour", t),
            o.imply("meridiem", a.Meridiem.PM),
            o.addTag("casualReference/yesterday"),
            o.addTag("casualReference/evening"),
            o
        );
    }),
    (t.midnight = function (e) {
        let t = new n.ParsingComponents(e, {});
        return (
            e.getDateWithAdjustedTimezone().getHours() > 2 && t.addDurationAsImplied({ day: 1 }),
            t.assign("hour", 0),
            t.imply("minute", 0),
            t.imply("second", 0),
            t.imply("millisecond", 0),
            t.addTag("casualReference/midnight"),
            t
        );
    }),
    (t.morning = function (e, t = 6) {
        let r = new n.ParsingComponents(e, {});
        return (
            r.imply("meridiem", a.Meridiem.AM),
            r.imply("hour", t),
            r.imply("minute", 0),
            r.imply("second", 0),
            r.imply("millisecond", 0),
            r.addTag("casualReference/morning"),
            r
        );
    }),
    (t.afternoon = function (e, t = 15) {
        let r = new n.ParsingComponents(e, {});
        return (
            r.imply("meridiem", a.Meridiem.PM),
            r.imply("hour", t),
            r.imply("minute", 0),
            r.imply("second", 0),
            r.imply("millisecond", 0),
            r.addTag("casualReference/afternoon"),
            r
        );
    }),
    (t.noon = function (e) {
        let t = new n.ParsingComponents(e, {});
        return (
            t.imply("meridiem", a.Meridiem.AM),
            t.assign("hour", 12),
            t.imply("minute", 0),
            t.imply("second", 0),
            t.imply("millisecond", 0),
            t.addTag("casualReference/noon"),
            t
        );
    }));
let n = r(115835),
    i = r(767130),
    a = r(115004);
function o(e, t) {
    return s(e, -t);
}
function s(e, t) {
    let r = e.getDateWithAdjustedTimezone(),
        a = new n.ParsingComponents(e, {}),
        o = new Date(r.getTime());
    return (
        o.setDate(o.getDate() + t),
        (0, i.assignSimilarDate)(a, o),
        (0, i.implySimilarTime)(a, o),
        a.delete("meridiem"),
        a
    );
}
