((t.EmptyDuration = void 0),
    (t.addDuration = function (e, t) {
        var r, n, i, a, o, s, l;
        let u = new Date(e);
        if (
            (t.y && ((t.year = t.y), delete t.y),
            t.mo && ((t.month = t.mo), delete t.mo),
            t.M && ((t.month = t.M), delete t.M),
            t.w && ((t.week = t.w), delete t.w),
            t.d && ((t.day = t.d), delete t.d),
            t.h && ((t.hour = t.h), delete t.h),
            t.m && ((t.minute = t.m), delete t.m),
            t.s && ((t.second = t.s), delete t.s),
            t.ms && ((t.millisecond = t.ms), delete t.ms),
            "year" in t)
        ) {
            let e = Math.floor(t.year);
            u.setFullYear(u.getFullYear() + e);
            let n = t.year - e;
            n > 0 && ((t.month = null != (r = null == t ? void 0 : t.month) ? r : 0), (t.month += 12 * n));
        }
        if ("quarter" in t) {
            let e = Math.floor(t.quarter);
            u.setMonth(u.getMonth() + 3 * e);
        }
        if ("month" in t) {
            let e = Math.floor(t.month);
            u.setMonth(u.getMonth() + e);
            let r = t.month - e;
            r > 0 && ((t.week = null != (n = null == t ? void 0 : t.week) ? n : 0), (t.week += 4 * r));
        }
        if ("week" in t) {
            let e = Math.floor(t.week);
            u.setDate(u.getDate() + 7 * e);
            let r = t.week - e;
            r > 0 && ((t.day = null != (i = null == t ? void 0 : t.day) ? i : 0), (t.day += Math.round(7 * r)));
        }
        if ("day" in t) {
            let e = Math.floor(t.day);
            u.setDate(u.getDate() + e);
            let r = t.day - e;
            r > 0 && ((t.hour = null != (a = null == t ? void 0 : t.hour) ? a : 0), (t.hour += Math.round(24 * r)));
        }
        if ("hour" in t) {
            let e = Math.floor(t.hour);
            u.setHours(u.getHours() + e);
            let r = t.hour - e;
            r > 0 &&
                ((t.minute = null != (o = null == t ? void 0 : t.minute) ? o : 0), (t.minute += Math.round(60 * r)));
        }
        if ("minute" in t) {
            let e = Math.floor(t.minute);
            u.setMinutes(u.getMinutes() + e);
            let r = t.minute - e;
            r > 0 &&
                ((t.second = null != (s = null == t ? void 0 : t.second) ? s : 0), (t.second += Math.round(60 * r)));
        }
        if ("second" in t) {
            let e = Math.floor(t.second);
            u.setSeconds(u.getSeconds() + e);
            let r = t.second - e;
            r > 0 &&
                ((t.millisecond = null != (l = null == t ? void 0 : t.millisecond) ? l : 0),
                (t.millisecond += Math.round(1e3 * r)));
        }
        if ("millisecond" in t) {
            let e = Math.floor(t.millisecond);
            u.setMilliseconds(u.getMilliseconds() + e);
        }
        return u;
    }),
    (t.reverseDuration = function (e) {
        let t = {};
        for (let r in e) t[r] = -e[r];
        return t;
    }),
    (t.EmptyDuration = { day: 0, second: 0, millisecond: 0 }));
