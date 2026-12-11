n.d(t, {
    K7: () => b,
    mk: () => O,
    Fe: () => R,
    i$: () => C,
    Tf: () => v,
    m_: () => m,
    c_: () => g,
    Xm: () => G,
    P6: () => w,
    N5: () => U,
    ro: () => T,
    v0: () => S,
    uN: () => P,
    ww: () => N,
});
var i = n(536637),
    r = n.n(i),
    a = n(873298),
    s = n(73153);
n(321073);
var l = n(253400);
let o =
    null != window.DiscordNative
        ? function (e, t) {
              return l.Ay.getDiscordUtils()?.createDateFormatter?.(e, t);
          }
        : void 0;
var d = n(253932),
    c = n(773669),
    u = n(146587);
function _(e, t) {
    try {
        return Intl.DateTimeFormat(e, t).format;
    } catch (e) {
        return Intl.DateTimeFormat(void 0, t).format;
    }
}
function E(e, t) {
    if ("function" == typeof t) {
        let n = r().localeData(),
            i = t.bind(n);
        return (t, n) => i({ [e]: () => t }, n);
    }
    return ((t = Array.isArray(t) ? t : t.format), (e) => t[e]);
}
function A(e, t, n) {
    return e < 12 ? (n ? "am" : "AM") : n ? "pm" : "PM";
}
let f = new (n(626584).A)("DateUtils"),
    h = Object.create(null);
function I() {
    let e = d.PZ.getSetting(),
        t = e !== a.PZ.AUTO;
    for (let n of Object.values(u.intl.formatConfig.time))
        null != n &&
            "hour" in n &&
            (t && e === a.PZ.H12
                ? (n.hourCycle = "h12")
                : t && e === a.PZ.H23
                  ? (n.hourCycle = "h23")
                  : delete n.hourCycle);
}
function p(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = e;
    "string" == typeof e ||
        "number" == typeof e ||
        e instanceof Date ||
        (f.error("Invalid date given to startOfDay", { d: e }), (n = new Date()));
    let i = new Date(n),
        r = i.getTime();
    return (t || (r -= 6e4 * i.getTimezoneOffset()), 864e5 * Math.floor(r / 864e5));
}
function m(e, t) {
    return Math.floor((p(e, !1) - p(t, !1)) / 864e5);
}
function g(e, t) {
    return (e.getTime() - t.getTime()) / 864e5;
}
function T(e, t) {
    return 864e5 >= Math.abs(e - t) && e.getDate() === t.getDate();
}
function S(e, t, n) {
    return Math.abs(e.valueOf() - t.valueOf()) < n;
}
function N() {
    let e = d.PZ.getSetting();
    return (
        e === a.PZ.H12 ||
        (e !== a.PZ.H23 &&
            (new Intl.DateTimeFormat(c.default.locale, { hour: "numeric" }).resolvedOptions().hour12 ?? !1))
    );
}
function C(e, t, n) {
    let i = y(e).locale(),
        s = `${i}:${t}:${n ?? d.PZ.getSetting()}`,
        l = h[s];
    return (
        null == l &&
            (l = h[s] =
                (function (e, t) {
                    var n;
                    let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                        s =
                            t ??
                            (function () {
                                let {
                                    months: e,
                                    monthsShort: t,
                                    weekdays: n,
                                    weekdaysShort: i,
                                    weekdaysMin: a,
                                    meridiem: s = A,
                                    ordinal: l,
                                    longDateFormat: o,
                                    week: d = { dow: 0, doy: 6 },
                                } = r().localeData()._config;
                                return {
                                    months: E("month", e),
                                    monthsShort: E("month", t),
                                    weekdays: E("day", n),
                                    weekdaysShort: E("day", i),
                                    weekdaysMin: E("day", a),
                                    meridiem: s,
                                    ordinal: "string" == typeof l ? (e) => l.replace("%d", `${e}`) : l,
                                    longDateFormat: o,
                                    longFormatters: [],
                                    week: d,
                                };
                            })();
                    (void 0 !== t || i || 0) &&
                        (e = (n = e).replace(/L[L|T|S]{0,3}/g, (e, t) => {
                            if (/^LLLL/.test(e)) return s.longDateFormat.LLLL;
                            if (/^LLL/.test(e)) return s.longDateFormat.LLL + e.slice(3);
                            if (/^LL/.test(e)) return s.longDateFormat.LL + e.slice(2);
                            if (/^LTS/.test(e)) return s.longDateFormat.LTS + e.slice(3);
                            if (/^LT/.test(e)) return s.longDateFormat.LT + e.slice(2);
                            else if (/^L/.test(e) && "[" !== n[t - 1]) return s.longDateFormat.L + e.slice(1);
                            return e;
                        }));
                    let l = [],
                        f = {
                            month: !1,
                            dayOfYear: !1,
                            date: !1,
                            day: !1,
                            week: !1,
                            isoweek: !1,
                            year: !1,
                            hour: !1,
                            minutes: !1,
                            seconds: !1,
                            millis: !1,
                            offset: !1,
                        },
                        h = e;
                    function I(e) {
                        l.push("(" + e + ")");
                    }
                    function p(e) {
                        h = h.slice(e);
                    }
                    for (; h.length > 0;) {
                        switch (h.charAt(0)) {
                            case "M":
                                if (((f.month = !0), /^MMMM/.test(h))) {
                                    (I(`localeData.months(_month, "${e}")`), p(4));
                                    continue;
                                }
                                if (/^MMM/.test(h)) {
                                    (I(`localeData.monthsShort(_month, "${e}")`), p(3));
                                    continue;
                                }
                                if (/^MM/.test(h)) {
                                    (I('_month+1 < 10 ? "0" : ""'), I("_month+1"), p(2));
                                    continue;
                                }
                                if (/^Mo/.test(h)) {
                                    (I('localeData.ordinal(_month, "M")'), p(2));
                                    continue;
                                }
                                (I("_month + 1"), p(1));
                                continue;
                            case "Q":
                                if (((f.month = !0), /^Qo/.test(h))) {
                                    (I('localeData.ordinal((_month + 1) / 3, "Q")'), p(2));
                                    continue;
                                }
                                (I("Math.ceil((_month + 1) / 3)"), p(1));
                                continue;
                            case "D":
                                if (/^DDD/.test(h)) {
                                    if (((f.dayOfYear = !0), /^DDDD/.test(h))) {
                                        (I('_doy < 100 ? "0" : ""'), I('_doy < 10 ? "0" : ""'), I("_doy"), p(4));
                                        continue;
                                    }
                                    if (/^DDDo/.test(h)) {
                                        (I('localeData.ordinal(_doy, "DDD")'), p(4));
                                        continue;
                                    }
                                    (I("_doy"), p(3));
                                    continue;
                                }
                                if (((f.date = !0), /^DD/.test(h))) {
                                    (I('_date < 10 ? "0" : ""'), I("_date"), p(2));
                                    continue;
                                }
                                if (/^Do/.test(h)) {
                                    (I('localeData.ordinal(_date, "D")'), p(2));
                                    continue;
                                }
                                (I("_date"), p(1));
                                continue;
                            case "d":
                                if (((f.day = !0), /^dddd/.test(h))) {
                                    (I(`localeData.weekdays(_day, "${e}")`), p(4));
                                    continue;
                                }
                                if (/^ddd/.test(h)) {
                                    (I(`localeData.weekdaysShort(_day, "${e}")`), p(3));
                                    continue;
                                }
                                if (/^dd/.test(h)) {
                                    (I(`localeData.weekdaysMin(_day, "${e}")`), p(2));
                                    continue;
                                }
                                if (/^do/.test(h)) {
                                    (I('localeData.ordinal(_day, "d")'), p(2));
                                    continue;
                                }
                                (I("_day"), p(1));
                                continue;
                            case "e":
                                ((f.day = !0), I("(_day + 7 - " + +s.week.dow + ") % 7"), p(1));
                                continue;
                            case "E":
                                ((f.day = !0), I("_day === 0 ? 7 : _day"), p(1));
                                continue;
                            case "w":
                                if (((f.week = !0), /^ww/.test(h))) {
                                    (I('_week < 10 ? "0" : ""'), I("_week"), p(2));
                                    continue;
                                }
                                if (/^wo/.test(h)) {
                                    (I('localeData.ordinal(_week, "w")'), p(2));
                                    continue;
                                }
                                (I("_week"), p(1));
                                continue;
                            case "W":
                                if (((f.isoweek = !0), /^WW/.test(h))) {
                                    (I('_i_week < 10 ? "0" : ""'), I("_i_week"), p(2));
                                    continue;
                                }
                                if (/^Wo/.test(h)) {
                                    (I('localeData.ordinal(_i_week, "W")'), p(2));
                                    continue;
                                }
                                (I("_i_week"), p(1));
                                continue;
                            case "Y":
                                if (((f.year = !0), /^YYYY/.test(h))) {
                                    (I("_year"), p(4));
                                    continue;
                                }
                                if (/^YY/.test(h)) {
                                    (I('(_year % 100) < 10 ? "0" : ""'), I("_year % 100"), p(2));
                                    continue;
                                }
                                (I('_year < 9999 ? _year : "+" + _year'), p(1));
                                continue;
                            case "g":
                                if (((f.week = !0), /^gggg/.test(h))) {
                                    (I("_weekYear"), p(4));
                                    continue;
                                }
                                if (/^gg/.test(h)) {
                                    (I('(_weekYear % 100) < 10 ? "0" : ""'), I("_weekYear % 100"), p(2));
                                    continue;
                                }
                                break;
                            case "G":
                                if (((f.isoweek = !0), /^GGGG/.test(h))) {
                                    (I("_i_weekYear"), p(4));
                                    continue;
                                }
                                if (/^GG/.test(h)) {
                                    (I('(_i_weekYear % 100) < 10 ? "0" : ""'), I("_i_weekYear % 100"), p(2));
                                    continue;
                                }
                                break;
                            case "A":
                                ((f.hour = !0), (f.minutes = !0), I("localeData.meridiem(_hour, _mins, false)"), p(1));
                                continue;
                            case "a":
                                ((f.hour = !0), (f.minutes = !0), I("localeData.meridiem(_hour, _mins, true)"), p(1));
                                continue;
                            case "H":
                                if (((f.hour = !0), /^HH/.test(h))) {
                                    (I('_hour < 10 ? "0" : ""'), I("_hour"), p(2));
                                    continue;
                                }
                                (I("_hour"), p(1));
                                continue;
                            case "h":
                                if (((f.hour = !0), /^hh/.test(h))) {
                                    (I('((_hour+11) % 12) < 9 ? "0" : ""'), I("((_hour+11) % 12) + 1"), p(2));
                                    continue;
                                }
                                (I("((_hour+11) % 12) + 1"), p(1));
                                continue;
                            case "k":
                                if (((f.hour = !0), /^kk/.test(h))) {
                                    (I('_hour > 0 && _hour < 10 ? "0" : ""'), I('_hour === 0 ? "24" : _hour'), p(2));
                                    continue;
                                }
                                (I('_hour === 0 ? "24" : _hour'), p(1));
                                continue;
                            case "m":
                                if (((f.minutes = !0), /^mm/.test(h))) {
                                    (I('_mins < 10 ? "0" : ""'), I("_mins"), p(2));
                                    continue;
                                }
                                (I("_mins"), p(1));
                                continue;
                            case "s":
                                if (((f.seconds = !0), /^ss/.test(h))) {
                                    (I('_secs < 10 ? "0" : ""'), I("_secs"), p(2));
                                    continue;
                                }
                                (I("_secs"), p(1));
                                continue;
                            case "S":
                                if (((f.millis = !0), /^SSS/.test(h))) {
                                    (I('_ms < 100 ? "0" : ""'), I('_ms < 10 ? "0" : ""'), I("_ms"));
                                    let e = /^S{3,9}/.exec(h);
                                    if (null == e) throw Error("ms len regex failed");
                                    let t = e[0].length;
                                    (t > 3 && I(`"${Array(t - 2).join("0")}"`), p(t));
                                    continue;
                                }
                                if (/^SS/.test(h)) {
                                    (I('_ms < 100 ? "0" : ""'), I("Math.floor(_ms/10)"), p(2));
                                    continue;
                                }
                                (I("Math.floor(_ms / 100)"), p(1));
                                continue;
                            case "Z":
                                if (((f.offset = !0), /^ZZ/.test(h))) {
                                    (I('_offs >= 0 ? "+" : "-"'),
                                        I('_offH < 10 ? "0" : ""'),
                                        I("_offH"),
                                        I('_offM < 10 ? "0" : ""'),
                                        I("_offM"),
                                        p(2));
                                    continue;
                                }
                                (I('_offs >= 0 ? "+" : "-"'),
                                    I('_offH < 10 ? "0" : ""'),
                                    I("_offH"),
                                    I('":"'),
                                    I('_offM < 10 ? "0" : ""'),
                                    I("_offM"),
                                    p(1));
                                continue;
                            case "X":
                                (I("Math.floor(d / 1000)"), p(1));
                                continue;
                            case "x":
                                (I("d.valueOf()"), p(1));
                                continue;
                            case "L":
                                let t = /^L(?:TS?|L*(?: LTS?)?)/.exec(h)?.[0] ?? "L";
                                (s.longFormatters.push(
                                    (function (e) {
                                        let t, n, i, r;
                                        "LLLL" === e
                                            ? ((t = "full"), (n = "short"))
                                            : "LLL" === e
                                              ? ((t = "long"), (n = "short"))
                                              : "LL" === e
                                                ? (t = "long")
                                                : "L" === e
                                                  ? (t = "short")
                                                  : "LT" === e
                                                    ? (n = "short")
                                                    : "LTS" === e
                                                      ? (n = "medium")
                                                      : "L LT" === e
                                                        ? ((t = "short"), (n = "short"))
                                                        : ((t = "short"), (n = "medium"));
                                        let s = { dateStyle: t, timeStyle: n },
                                            l = d.PZ.getSetting();
                                        if (l !== a.PZ.AUTO)
                                            switch (l) {
                                                case a.PZ.H12:
                                                    s.hourCycle = "h12";
                                                    break;
                                                case a.PZ.H23:
                                                    s.hourCycle = "h23";
                                            }
                                        return null !=
                                            (r = (function (e, t) {
                                                if (null == o) return null;
                                                try {
                                                    let n = e === u.initialLocale,
                                                        i =
                                                            null != e &&
                                                            e.split("-")[0] === u.systemLocale?.split("-")[0],
                                                        r = o(n && i ? void 0 : e, t);
                                                    if (null == r) return null;
                                                    let a = null;
                                                    return function (n) {
                                                        try {
                                                            return r(n);
                                                        } catch (e) {}
                                                        return (null == a && (a = _(e, t)), a(n));
                                                    };
                                                } catch (e) {
                                                    return null;
                                                }
                                            })((i = c.default.locale), s))
                                            ? r
                                            : _(i, s);
                                    })(t),
                                ),
                                    I(`localeData.longFormatters[${s.longFormatters.length - 1}](d)`),
                                    p(t.length));
                                continue;
                            case "[":
                                let n = h.indexOf("]");
                                if (-1 === n) {
                                    (I('"["'), p(1));
                                    continue;
                                }
                                (I(JSON.stringify(h.slice(1, n))), p(n + 1));
                                continue;
                        }
                        (I(JSON.stringify(h.charAt(0))), p(1));
                    }
                    let m = "";
                    (f.date && (m += "var _date = d.get" + (i ? "UTC" : "") + "Date();\n"),
                        f.month && (m += "var _month = d.get" + (i ? "UTC" : "") + "Month();\n"),
                        f.dayOfYear &&
                            (m +=
                                "var _startOfYear = new Date(d.valueOf());\n_startOfYear.set" +
                                (i ? "UTC" : "") +
                                "Month(0);\n_startOfYear.set" +
                                (i ? "UTC" : "") +
                                "Date(1);\nvar _doy = Math.round((d - _startOfYear) / 864e5) + 1;\n"),
                        f.day && (m += "var _day = d.get" + (i ? "UTC" : "") + "Day();\n"),
                        f.year && (m += "var _year = d.get" + (i ? "UTC" : "") + "FullYear();\n"),
                        f.hour && (m += "var _hour = d.get" + (i ? "UTC" : "") + "Hours();\n"),
                        f.minutes && (m += "var _mins = d.get" + (i ? "UTC" : "") + "Minutes();\n"),
                        f.seconds && (m += "var _secs = d.get" + (i ? "UTC" : "") + "Seconds();\n"),
                        f.millis && (m += "var _ms = d.get" + (i ? "UTC" : "") + "Milliseconds();\n"),
                        f.offset &&
                            (i
                                ? (m += "var _offs = 0, _absOffs = 0, _offH = 0, _offM = 0;")
                                : (m +=
                                      "var _offs = -d.getTimezoneOffset();\nvar _absOffs = _offs < 0 ? -_offs : _offs;\nvar _offH = Math.floor(_absOffs / 60);\nvar _offM = _absOffs % 60;\n")),
                        f.week &&
                            (m +=
                                "var _wend = " +
                                (s.week.doy - s.week.dow) +
                                ";\nvar _ddw = " +
                                +s.week.doy +
                                " - d.get" +
                                (i ? "UTC" : "") +
                                "Day();\nif(_ddw > _wend) _ddw -= 7;\nif(_ddw < _wend - 7) _ddw += 7;\nvar _d2 = new Date(d.valueOf());\n_d2.set" +
                                (i ? "UTC" : "") +
                                "Date(d.get" +
                                (i ? "UTC" : "") +
                                "Date() + _ddw);\nvar _soy2 = new Date(_d2.valueOf());\n_soy2.set" +
                                (i ? "UTC" : "") +
                                "Month(0);\n_soy2.set" +
                                (i ? "UTC" : "") +
                                "Date(1);\nvar _doy2 = Math.round((_d2 - _soy2) / 864e5) + 1;\nvar _week = Math.ceil(_doy2 / 7);\nvar _weekYear = _d2.get" +
                                (i ? "UTC" : "") +
                                "FullYear();\n"),
                        f.isoweek &&
                            (m +=
                                "var _i_wend = 3;\nvar _i_ddw = 4 - d.get" +
                                (i ? "UTC" : "") +
                                "Day();\nif(_i_ddw > _i_wend) _i_ddw -= 7;\nif(_i_ddw < _i_wend - 7) _i_ddw += 7;\nvar _i_d2 = new Date(d.valueOf());\n_i_d2.set" +
                                (i ? "UTC" : "") +
                                "Date(d.get" +
                                (i ? "UTC" : "") +
                                "Date() + _i_ddw);\nvar _i_soy2 = new Date(_i_d2.valueOf());\n_i_soy2.set" +
                                (i ? "UTC" : "") +
                                "Month(0);\n_i_soy2.set" +
                                (i ? "UTC" : "") +
                                "Date(1);\nvar _i_doy2 = Math.round((_i_d2 - _i_soy2) / 864e5) + 1;\nvar _i_week = Math.ceil(_i_doy2 / 7);\nvar _i_weekYear = _i_d2.get" +
                                (i ? "UTC" : "") +
                                "FullYear();\n"));
                    let g = Function(
                        "d",
                        "localeData",
                        (m += `return (
"" +
${l.join(" +\n")}
);`),
                    );
                    return (e) => g(e, s);
                })(t)),
        l(L(e))
    );
}
function O(e) {
    let t,
        n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        i = arguments.length > 2 ? arguments[2] : void 0,
        a = r().localeData(),
        s = r()(),
        l = m(L(e), s.toDate());
    if (l < -1) return C(e, "L LT", i);
    if (l < 0) t = "lastDay";
    else if (l < 1) {
        if (n) return C(e, "LT", i);
        t = "sameDay";
    } else t = l < 2 ? "nextDay" : "sameElse";
    return C(e, a.calendar(t, y(e), s), i);
}
function R(e, t) {
    let n = r().localeData(),
        i = r()(),
        a = m(L(e), i.toDate());
    return 0 === a
        ? C(e, "LT", t)
        : -1 === a
          ? C(e, n.calendar("lastDay", y(e), i), t)
          : a > -7
            ? C(e, "dddd", t)
            : C(e, "L", t);
}
function y(e) {
    return r().isMoment(e) ? e : r()(e);
}
function L(e) {
    return r().isMoment(e) ? e.toDate() : e;
}
function b(e) {
    let t,
        n = r().localeData(),
        i = new Date(),
        a = m(e, i);
    return "sameElse" ==
        (t = a < -1 ? "sameElse" : a < 0 ? "lastDay" : a < 1 ? "sameDay" : a < 2 ? "nextDay" : "sameElse")
        ? C(e, "LLL")
        : C(e, n.calendar(t, r()(e), r()(i)));
}
(c.default.addChangeListener(function () {
    h = Object.create(null);
}),
    s.h.subscribe("USER_SETTINGS_PROTO_UPDATE", I),
    s.h.subscribe("CONNECTION_OPEN", I));
let D = [
    { key: "days", millisecondsInUnit: 864e5 },
    { key: "hours", millisecondsInUnit: 36e5 },
    { key: "minutes", millisecondsInUnit: 6e4 },
    { key: "seconds", millisecondsInUnit: 1e3 },
];
function v(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = { days: 0, hours: 0, minutes: 0, seconds: +!!n };
    if (e > t || (n && Number(e) + 1200 > Number(t))) return i;
    let r = Number(t) - Number(e);
    return (
        D.forEach((e) => {
            let { key: t, millisecondsInUnit: n } = e;
            ((i[t] = Math.floor(r / n)), (r -= i[t] * n));
        }),
        i
    );
}
function P(e, t) {
    return e.days > 0
        ? u.intl.formatToPlainString(t.days, { days: e.days, hours: e.hours })
        : e.hours > 0
          ? u.intl.formatToPlainString(t.hours, { hours: e.hours, minutes: e.minutes })
          : u.intl.formatToPlainString(t.minutes, { minutes: Math.max(1, e.minutes) });
}
function M() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
}
function U() {
    let e = M(),
        t = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
    return (e.getDate() / t) * 100;
}
function w() {
    let e = M();
    return new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() - e.getDate();
}
function G(e) {
    return null == e
        ? ""
        : (function (e) {
              if (e.length >= 200) throw Error("Date string exceeds maximum length");
              return r()(e);
          })(e).format("YYYY-MM-DDTHH:mm");
}
