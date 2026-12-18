function i(t) {
    return Date.UTC(t.y, t.m - 1, t.d, t.h, t.i, t.s);
}
function s(t, e) {
    return t.y === e.y && t.m === e.m && t.d === e.d && t.h === e.h && t.i === e.i && t.s === e.s;
}
function a(t, e, r) {
    return n(
        (function (t, e) {
            let r = new Date(Date.parse(t));
            if (isNaN(r)) throw Error("Invalid ISO8601 passed to timezone parser.");
            let i = t.substring(9);
            return i.includes("Z") || i.includes("+") || i.includes("-")
                ? h(
                      r.getUTCFullYear(),
                      r.getUTCMonth() + 1,
                      r.getUTCDate(),
                      r.getUTCHours(),
                      r.getUTCMinutes(),
                      r.getUTCSeconds(),
                      "Etc/UTC",
                  )
                : h(r.getFullYear(), r.getMonth() + 1, r.getDate(), r.getHours(), r.getMinutes(), r.getSeconds(), e);
        })(t, e),
        r,
    );
}
function n(t, e) {
    let r = new Date(i(t)),
        a = o(r, t.tz),
        n = i(t),
        h = i(a),
        l = new Date(r.getTime() + (n - h)),
        u = o(l, t.tz);
    if (s(u, t)) {
        let e = new Date(l.getTime() - 36e5);
        return s(o(e, t.tz), t) ? e : l;
    }
    let d = new Date(l.getTime() + i(t) - i(u));
    if (s(o(d, t.tz), t)) return d;
    if (e) throw Error("Invalid date passed to fromTZ()");
    return l.getTime() > d.getTime() ? l : d;
}
function o(t, e) {
    let r;
    try {
        r = new Intl.DateTimeFormat("en-US", {
            timeZone: e,
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            hour12: !1,
        }).formatToParts(t);
    } catch (r) {
        let t = r instanceof Error ? r.message : String(r);
        throw RangeError(
            `toTZ: Invalid timezone '${e}' or date. Please provide a valid IANA timezone (e.g., 'America/New_York', 'Europe/Stockholm'). Original error: ${t}`,
        );
    }
    let i = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0 };
    for (let t of r)
        ("year" === t.type ||
            "month" === t.type ||
            "day" === t.type ||
            "hour" === t.type ||
            "minute" === t.type ||
            "second" === t.type) &&
            (i[t.type] = parseInt(t.value, 10));
    if (isNaN(i.year) || isNaN(i.month) || isNaN(i.day) || isNaN(i.hour) || isNaN(i.minute) || isNaN(i.second))
        throw Error(
            `toTZ: Failed to parse all date components from timezone '${e}'. This may indicate an invalid date or timezone configuration. Parsed components: ${JSON.stringify(i)}`,
        );
    return (
        24 === i.hour && (i.hour = 0), { y: i.year, m: i.month, d: i.day, h: i.hour, i: i.minute, s: i.second, tz: e }
    );
}
function h(t, e, r, i, s, a, n) {
    return { y: t, m: e, d: r, h: i, i: s, s: a, tz: n };
}
var l = [1, 2, 4, 8, 16],
    u = class {
        pattern;
        timezone;
        mode;
        alternativeWeekdays;
        sloppyRanges;
        second;
        minute;
        hour;
        day;
        month;
        dayOfWeek;
        year;
        lastDayOfMonth;
        lastWeekday;
        nearestWeekdays;
        starDOM;
        starDOW;
        starYear;
        useAndLogic;
        constructor(t, e, r) {
            ((this.pattern = t),
                (this.timezone = e),
                (this.mode = r?.mode ?? "auto"),
                (this.alternativeWeekdays = r?.alternativeWeekdays ?? !1),
                (this.sloppyRanges = r?.sloppyRanges ?? !1),
                (this.second = Array(60).fill(0)),
                (this.minute = Array(60).fill(0)),
                (this.hour = Array(24).fill(0)),
                (this.day = Array(31).fill(0)),
                (this.month = Array(12).fill(0)),
                (this.dayOfWeek = Array(7).fill(0)),
                (this.year = Array(1e4).fill(0)),
                (this.lastDayOfMonth = !1),
                (this.lastWeekday = !1),
                (this.nearestWeekdays = Array(31).fill(0)),
                (this.starDOM = !1),
                (this.starDOW = !1),
                (this.starYear = !1),
                (this.useAndLogic = !1),
                this.parse());
        }
        parse() {
            if (!("string" == typeof this.pattern || this.pattern instanceof String))
                throw TypeError("CronPattern: Pattern has to be of type string.");
            this.pattern.indexOf("@") >= 0 && (this.pattern = this.handleNicknames(this.pattern).trim());
            let t = this.pattern.match(/\S+/g) || [""],
                e = t.length;
            if (t.length < 5 || t.length > 7)
                throw TypeError(
                    "CronPattern: invalid configuration format ('" +
                        this.pattern +
                        "'), exactly five, six, or seven space separated parts are required.",
                );
            if ("auto" !== this.mode) {
                let t;
                switch (this.mode) {
                    case "5-part":
                        t = 5;
                        break;
                    case "6-part":
                        t = 6;
                        break;
                    case "7-part":
                        t = 7;
                        break;
                    case "5-or-6-parts":
                        t = [5, 6];
                        break;
                    case "6-or-7-parts":
                        t = [6, 7];
                        break;
                    default:
                        t = 0;
                }
                if (!(Array.isArray(t) ? t.includes(e) : e === t)) {
                    let r = Array.isArray(t) ? t.join(" or ") : t.toString();
                    throw TypeError(
                        `CronPattern: mode '${this.mode}' requires exactly ${r} parts, but pattern '${this.pattern}' has ${e} parts.`,
                    );
                }
            }
            if (
                (5 === t.length && t.unshift("0"),
                6 === t.length && t.push("*"),
                "LW" === t[3].toUpperCase()
                    ? ((this.lastWeekday = !0), (t[3] = ""))
                    : t[3].toUpperCase().indexOf("L") >= 0 &&
                      ((t[3] = t[3].replace(/L/gi, "")), (this.lastDayOfMonth = !0)),
                "*" == t[3] && (this.starDOM = !0),
                "*" == t[6] && (this.starYear = !0),
                t[4].length >= 3 && (t[4] = this.replaceAlphaMonths(t[4])),
                t[5].length >= 3 &&
                    (t[5] = this.alternativeWeekdays ? this.replaceAlphaDaysQuartz(t[5]) : this.replaceAlphaDays(t[5])),
                t[5].startsWith("+") && ((this.useAndLogic = !0), (t[5] = t[5].substring(1)), "" === t[5]))
            )
                throw TypeError("CronPattern: Day-of-week field cannot be empty after '+' modifier.");
            switch (
                ("*" == t[5] && (this.starDOW = !0),
                this.pattern.indexOf("?") >= 0 &&
                    ((t[0] = t[0].replace(/\?/g, "*")),
                    (t[1] = t[1].replace(/\?/g, "*")),
                    (t[2] = t[2].replace(/\?/g, "*")),
                    (t[3] = t[3].replace(/\?/g, "*")),
                    (t[4] = t[4].replace(/\?/g, "*")),
                    (t[5] = t[5].replace(/\?/g, "*")),
                    t[6] && (t[6] = t[6].replace(/\?/g, "*"))),
                this.mode)
            ) {
                case "5-part":
                    ((t[0] = "0"), (t[6] = "*"));
                    break;
                case "6-part":
                case "5-or-6-parts":
                    t[6] = "*";
            }
            (this.throwAtIllegalCharacters(t),
                this.partToArray("second", t[0], 0, 1),
                this.partToArray("minute", t[1], 0, 1),
                this.partToArray("hour", t[2], 0, 1),
                this.partToArray("day", t[3], -1, 1),
                this.partToArray("month", t[4], -1, 1));
            let r = this.alternativeWeekdays ? -1 : 0;
            (this.partToArray("dayOfWeek", t[5], r, 63),
                this.partToArray("year", t[6], 0, 1),
                !this.alternativeWeekdays && this.dayOfWeek[7] && (this.dayOfWeek[0] = this.dayOfWeek[7]));
        }
        partToArray(t, e, r, i) {
            let s = this[t],
                a = "day" === t && this.lastDayOfMonth,
                n = "day" === t && this.lastWeekday;
            if ("" === e && !a && !n)
                throw TypeError(
                    "CronPattern: configuration entry " + t + " (" + e + ") is empty, check for trailing spaces.",
                );
            if ("*" === e) return s.fill(i);
            let o = e.split(",");
            if (o.length > 1) for (let e = 0; e < o.length; e++) this.partToArray(t, o[e], r, i);
            else
                -1 !== e.indexOf("-") && -1 !== e.indexOf("/")
                    ? this.handleRangeWithStepping(e, t, r, i)
                    : -1 !== e.indexOf("-")
                      ? this.handleRange(e, t, r, i)
                      : -1 !== e.indexOf("/")
                        ? this.handleStepping(e, t, r, i)
                        : "" !== e && this.handleNumber(e, t, r, i);
        }
        throwAtIllegalCharacters(t) {
            for (let e = 0; e < t.length; e++)
                if ((3 === e ? /[^/*0-9,\-WwLl]+/ : 5 === e ? /[^/*0-9,\-#Ll]+/ : /[^/*0-9,\-]+/).test(t[e]))
                    throw TypeError(
                        "CronPattern: configuration entry " + e + " (" + t[e] + ") contains illegal characters.",
                    );
        }
        handleNumber(t, e, r, i) {
            let s = this.extractNth(t, e),
                a = t.toUpperCase().includes("W");
            if ("day" !== e && a)
                throw TypeError("CronPattern: Nearest weekday modifier (W) only allowed in day-of-month.");
            a && (e = "nearestWeekdays");
            let n = parseInt(s[0], 10) + r;
            if (isNaN(n)) throw TypeError("CronPattern: " + e + " is not a number: '" + t + "'");
            this.setPart(e, n, s[1] || i);
        }
        setPart(t, e, r) {
            if (!Object.prototype.hasOwnProperty.call(this, t))
                throw TypeError("CronPattern: Invalid part specified: " + t);
            if ("dayOfWeek" === t) {
                if ((7 === e && (e = 0), e < 0 || e > 6))
                    throw RangeError("CronPattern: Invalid value for dayOfWeek: " + e);
                this.setNthWeekdayOfMonth(e, r);
                return;
            }
            if ("second" === t || "minute" === t) {
                if (e < 0 || e >= 60) throw RangeError("CronPattern: Invalid value for " + t + ": " + e);
            } else if ("hour" === t) {
                if (e < 0 || e >= 24) throw RangeError("CronPattern: Invalid value for " + t + ": " + e);
            } else if ("day" === t || "nearestWeekdays" === t) {
                if (e < 0 || e >= 31) throw RangeError("CronPattern: Invalid value for " + t + ": " + e);
            } else if ("month" === t) {
                if (e < 0 || e >= 12) throw RangeError("CronPattern: Invalid value for " + t + ": " + e);
            } else if ("year" === t && (e < 1 || e >= 1e4))
                throw RangeError("CronPattern: Invalid value for " + t + ": " + e + " (supported range: 1-9999)");
            this[t][e] = r;
        }
        validateNotNaN(t, e) {
            if (isNaN(t)) throw TypeError(e);
        }
        validateRange(t, e, r, i, s) {
            if (t > e) throw TypeError("CronPattern: From value is larger than to value: '" + s + "'");
            if (void 0 !== r) {
                if (0 === r) throw TypeError("CronPattern: Syntax error, illegal stepping: 0");
                if (r > this[i].length)
                    throw TypeError(
                        "CronPattern: Syntax error, steps cannot be greater than maximum value of part (" +
                            this[i].length +
                            ")",
                    );
            }
        }
        handleRangeWithStepping(t, e, r, i) {
            if (t.toUpperCase().includes("W"))
                throw TypeError("CronPattern: Syntax error, W is not allowed in ranges with stepping.");
            let s = this.extractNth(t, e),
                a = s[0].match(/^(\d+)-(\d+)\/(\d+)$/);
            if (null === a) throw TypeError("CronPattern: Syntax error, illegal range with stepping: '" + t + "'");
            let [, n, o, h] = a,
                l = parseInt(n, 10) + r,
                u = parseInt(o, 10) + r,
                d = parseInt(h, 10);
            (this.validateNotNaN(l, "CronPattern: Syntax error, illegal lower range (NaN)"),
                this.validateNotNaN(u, "CronPattern: Syntax error, illegal upper range (NaN)"),
                this.validateNotNaN(d, "CronPattern: Syntax error, illegal stepping: (NaN)"),
                this.validateRange(l, u, d, e, t));
            for (let t = l; t <= u; t += d) this.setPart(e, t, s[1] || i);
        }
        extractNth(t, e) {
            let r = t,
                i;
            if (r.includes("#")) {
                if ("dayOfWeek" !== e) throw Error("CronPattern: nth (#) only allowed in day-of-week field");
                ((i = r.split("#")[1]), (r = r.split("#")[0]));
            } else if (r.toUpperCase().endsWith("L")) {
                if ("dayOfWeek" !== e)
                    throw Error(
                        "CronPattern: L modifier only allowed in day-of-week field (use L alone for day-of-month)",
                    );
                ((i = "L"), (r = r.slice(0, -1)));
            }
            return [r, i];
        }
        handleRange(t, e, r, i) {
            if (t.toUpperCase().includes("W"))
                throw TypeError("CronPattern: Syntax error, W is not allowed in a range.");
            let s = this.extractNth(t, e),
                a = s[0].split("-");
            if (2 !== a.length) throw TypeError("CronPattern: Syntax error, illegal range: '" + t + "'");
            let n = parseInt(a[0], 10) + r,
                o = parseInt(a[1], 10) + r;
            (this.validateNotNaN(n, "CronPattern: Syntax error, illegal lower range (NaN)"),
                this.validateNotNaN(o, "CronPattern: Syntax error, illegal upper range (NaN)"),
                this.validateRange(n, o, void 0, e, t));
            for (let t = n; t <= o; t++) this.setPart(e, t, s[1] || i);
        }
        handleStepping(t, e, r, i) {
            if (t.toUpperCase().includes("W"))
                throw TypeError("CronPattern: Syntax error, W is not allowed in parts with stepping.");
            let s = this.extractNth(t, e),
                a = s[0].split("/");
            if (2 !== a.length) throw TypeError("CronPattern: Syntax error, illegal stepping: '" + t + "'");
            if (this.sloppyRanges) "" === a[0] && (a[0] = "*");
            else {
                if ("" === a[0])
                    throw TypeError(
                        "CronPattern: Syntax error, stepping with missing prefix ('" +
                            t +
                            "') is not allowed. Use wildcard (*/step) or range (min-max/step) instead.",
                    );
                if ("*" !== a[0])
                    throw TypeError(
                        "CronPattern: Syntax error, stepping with numeric prefix ('" +
                            t +
                            "') is not allowed. Use wildcard (*/step) or range (min-max/step) instead.",
                    );
            }
            let n = 0;
            "*" !== a[0] && (n = parseInt(a[0], 10) + r);
            let o = parseInt(a[1], 10);
            (this.validateNotNaN(o, "CronPattern: Syntax error, illegal stepping: (NaN)"),
                this.validateRange(0, this[e].length - 1, o, e, t));
            for (let t = n; t < this[e].length; t += o) this.setPart(e, t, s[1] || i);
        }
        replaceAlphaDays(t) {
            return t
                .replace(/-sun/gi, "-7")
                .replace(/sun/gi, "0")
                .replace(/mon/gi, "1")
                .replace(/tue/gi, "2")
                .replace(/wed/gi, "3")
                .replace(/thu/gi, "4")
                .replace(/fri/gi, "5")
                .replace(/sat/gi, "6");
        }
        replaceAlphaDaysQuartz(t) {
            return t
                .replace(/sun/gi, "1")
                .replace(/mon/gi, "2")
                .replace(/tue/gi, "3")
                .replace(/wed/gi, "4")
                .replace(/thu/gi, "5")
                .replace(/fri/gi, "6")
                .replace(/sat/gi, "7");
        }
        replaceAlphaMonths(t) {
            return t
                .replace(/jan/gi, "1")
                .replace(/feb/gi, "2")
                .replace(/mar/gi, "3")
                .replace(/apr/gi, "4")
                .replace(/may/gi, "5")
                .replace(/jun/gi, "6")
                .replace(/jul/gi, "7")
                .replace(/aug/gi, "8")
                .replace(/sep/gi, "9")
                .replace(/oct/gi, "10")
                .replace(/nov/gi, "11")
                .replace(/dec/gi, "12");
        }
        handleNicknames(t) {
            let e = t.trim().toLowerCase();
            if ("@yearly" === e || "@annually" === e) return "0 0 1 1 *";
            if ("@monthly" === e) return "0 0 1 * *";
            if ("@weekly" === e) return "0 0 * * 0";
            if ("@daily" === e || "@midnight" === e) return "0 0 * * *";
            if ("@hourly" === e) return "0 * * * *";
            if ("@reboot" === e)
                throw TypeError(
                    "CronPattern: @reboot is not supported in this environment. This is an event-based trigger that requires system startup detection.",
                );
            return t;
        }
        setNthWeekdayOfMonth(t, e) {
            if ("number" != typeof e && "L" === e.toUpperCase()) this.dayOfWeek[t] = 32 | this.dayOfWeek[t];
            else if (63 === e) this.dayOfWeek[t] = 63;
            else if (e < 6 && e > 0) this.dayOfWeek[t] = this.dayOfWeek[t] | l[e - 1];
            else
                throw TypeError(
                    `CronPattern: nth weekday out of range, should be 1-5 or L. Value: ${e}, Type: ${typeof e}`,
                );
        }
    },
    d = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    f = [
        ["month", "year", 0],
        ["day", "month", -1],
        ["hour", "day", 0],
        ["minute", "hour", 0],
        ["second", "minute", 0],
    ],
    p = class t {
        tz;
        ms;
        second;
        minute;
        hour;
        day;
        month;
        year;
        constructor(e, r) {
            if (((this.tz = r), e && e instanceof Date))
                if (isNaN(e)) throw TypeError("CronDate: Invalid date passed to CronDate constructor");
                else this.fromDate(e);
            else if (null == e) this.fromDate(new Date());
            else if (e && "string" == typeof e) this.fromString(e);
            else if (e instanceof t) this.fromCronDate(e);
            else throw TypeError("CronDate: Invalid type (" + typeof e + ") passed to CronDate constructor");
        }
        getLastDayOfMonth(t, e) {
            return 1 !== e ? d[e] : new Date(Date.UTC(t, e + 1, 0)).getUTCDate();
        }
        getLastWeekday(t, e) {
            let r = this.getLastDayOfMonth(t, e),
                i = new Date(Date.UTC(t, e, r)).getUTCDay();
            return 0 === i ? r - 2 : 6 === i ? r - 1 : r;
        }
        getNearestWeekday(t, e, r) {
            let i = this.getLastDayOfMonth(t, e);
            if (r > i) return -1;
            let s = new Date(Date.UTC(t, e, r)).getUTCDay();
            return 0 === s ? (r === i ? r - 2 : r + 1) : 6 === s ? (1 === r ? r + 2 : r - 1) : r;
        }
        isNthWeekdayOfMonth(t, e, r, i) {
            let s = new Date(Date.UTC(t, e, r)).getUTCDay(),
                a = 0;
            for (let i = 1; i <= r; i++) new Date(Date.UTC(t, e, i)).getUTCDay() === s && a++;
            if (63 & i && l[a - 1] & i) return !0;
            if (32 & i) {
                let i = this.getLastDayOfMonth(t, e);
                for (let a = r + 1; a <= i; a++) if (new Date(Date.UTC(t, e, a)).getUTCDay() === s) return !1;
                return !0;
            }
            return !1;
        }
        fromDate(t) {
            if (void 0 !== this.tz)
                if ("number" == typeof this.tz)
                    ((this.ms = t.getUTCMilliseconds()),
                        (this.second = t.getUTCSeconds()),
                        (this.minute = t.getUTCMinutes() + this.tz),
                        (this.hour = t.getUTCHours()),
                        (this.day = t.getUTCDate()),
                        (this.month = t.getUTCMonth()),
                        (this.year = t.getUTCFullYear()),
                        this.apply());
                else
                    try {
                        let e = o(t, this.tz);
                        ((this.ms = t.getMilliseconds()),
                            (this.second = e.s),
                            (this.minute = e.i),
                            (this.hour = e.h),
                            (this.day = e.d),
                            (this.month = e.m - 1),
                            (this.year = e.y));
                    } catch (e) {
                        let t = e instanceof Error ? e.message : String(e);
                        throw TypeError(
                            `CronDate: Failed to convert date to timezone '${this.tz}'. This may happen with invalid timezone names or dates. Original error: ${t}`,
                        );
                    }
            else
                ((this.ms = t.getMilliseconds()),
                    (this.second = t.getSeconds()),
                    (this.minute = t.getMinutes()),
                    (this.hour = t.getHours()),
                    (this.day = t.getDate()),
                    (this.month = t.getMonth()),
                    (this.year = t.getFullYear()));
        }
        fromCronDate(t) {
            ((this.tz = t.tz),
                (this.year = t.year),
                (this.month = t.month),
                (this.day = t.day),
                (this.hour = t.hour),
                (this.minute = t.minute),
                (this.second = t.second),
                (this.ms = t.ms));
        }
        apply() {
            if (
                !(this.month > 11) &&
                !(this.month < 0) &&
                !(this.day > d[this.month]) &&
                !(this.day < 1) &&
                !(this.hour > 59) &&
                !(this.minute > 59) &&
                !(this.second > 59) &&
                !(this.hour < 0) &&
                !(this.minute < 0) &&
                !(this.second < 0)
            )
                return !1;
            {
                let t = new Date(
                    Date.UTC(this.year, this.month, this.day, this.hour, this.minute, this.second, this.ms),
                );
                return (
                    (this.ms = t.getUTCMilliseconds()),
                    (this.second = t.getUTCSeconds()),
                    (this.minute = t.getUTCMinutes()),
                    (this.hour = t.getUTCHours()),
                    (this.day = t.getUTCDate()),
                    (this.month = t.getUTCMonth()),
                    (this.year = t.getUTCFullYear()),
                    !0
                );
            }
        }
        fromString(t) {
            if ("number" != typeof this.tz) return this.fromDate(a(t, this.tz));
            {
                let e = a(t);
                ((this.ms = e.getUTCMilliseconds()),
                    (this.second = e.getUTCSeconds()),
                    (this.minute = e.getUTCMinutes()),
                    (this.hour = e.getUTCHours()),
                    (this.day = e.getUTCDate()),
                    (this.month = e.getUTCMonth()),
                    (this.year = e.getUTCFullYear()),
                    this.apply());
            }
        }
        findNext(t, e, r, i) {
            return this._findMatch(t, e, r, i, 1);
        }
        _findMatch(t, e, r, i, s) {
            let a = this[e],
                n;
            r.lastDayOfMonth && (n = this.getLastDayOfMonth(this.year, this.month));
            let o =
                    r.starDOW || "day" != e
                        ? void 0
                        : new Date(Date.UTC(this.year, this.month, 1, 0, 0, 0, 0)).getUTCDay(),
                h = this[e] + i,
                l = 1 === s ? (t) => t < r[e].length : (t) => t >= 0;
            for (let u = h; l(u); u += s) {
                let s = r[e][u];
                if ("day" === e && !s) {
                    for (let t = 0; t < r.nearestWeekdays.length; t++)
                        if (r.nearestWeekdays[t]) {
                            let e = this.getNearestWeekday(this.year, this.month, t - i);
                            if (-1 === e) continue;
                            if (e === u - i) {
                                s = 1;
                                break;
                            }
                        }
                }
                if (
                    ("day" === e && r.lastWeekday && u - i === this.getLastWeekday(this.year, this.month) && (s = 1),
                    "day" === e && r.lastDayOfMonth && u - i == n && (s = 1),
                    "day" === e && !r.starDOW)
                ) {
                    let e = r.dayOfWeek[(o + (u - i - 1)) % 7];
                    if (e && 63 & e) e = +!!this.isNthWeekdayOfMonth(this.year, this.month, u - i, e);
                    else if (e) throw Error(`CronDate: Invalid value for dayOfWeek encountered. ${e}`);
                    s = r.useAndLogic || t.domAndDow || r.starDOM ? s && e : s || e;
                }
                if (s) return ((this[e] = u - i), a !== this[e] ? 2 : 1);
            }
            return 3;
        }
        recurse(t, e, r) {
            if (0 === r && !t.starYear) {
                if (this.year >= 0 && this.year < t.year.length && 0 === t.year[this.year]) {
                    let e = -1;
                    for (let r = this.year + 1; r < t.year.length && r < 1e4; r++)
                        if (1 === t.year[r]) {
                            e = r;
                            break;
                        }
                    if (-1 === e) return null;
                    ((this.year = e),
                        (this.month = 0),
                        (this.day = 1),
                        (this.hour = 0),
                        (this.minute = 0),
                        (this.second = 0),
                        (this.ms = 0));
                }
                if (this.year >= 1e4) return null;
            }
            let i = this.findNext(e, f[r][0], t, f[r][2]);
            if (i > 1) {
                let s = r + 1;
                for (; s < f.length;) ((this[f[s][0]] = -f[s][2]), s++);
                if (3 === i) {
                    if ((this[f[r][1]]++, (this[f[r][0]] = -f[r][2]), this.apply(), 0 === r && !t.starYear)) {
                        for (
                            ;
                            this.year >= 0 && this.year < t.year.length && 0 === t.year[this.year] && this.year < 1e4;
                        )
                            this.year++;
                        if (this.year >= 1e4 || this.year >= t.year.length) return null;
                    }
                    return this.recurse(t, e, 0);
                }
                if (this.apply()) return this.recurse(t, e, r - 1);
            }
            return (r += 1) >= f.length
                ? this
                : (t.starYear ? this.year >= 3e3 : this.year >= 1e4)
                  ? null
                  : this.recurse(t, e, r);
        }
        increment(t, e, r) {
            return (
                (this.second += void 0 !== e.interval && e.interval > 1 && r ? e.interval : 1),
                (this.ms = 0),
                this.apply(),
                this.recurse(t, e, 0)
            );
        }
        decrement(t, e) {
            return (
                (this.second -= void 0 !== e.interval && e.interval > 1 ? e.interval : 1),
                (this.ms = 0),
                this.apply(),
                this.recurseBackward(t, e, 0, 0)
            );
        }
        recurseBackward(t, e, r, i = 0) {
            if (i > 1e4) return null;
            if (0 === r && !t.starYear) {
                if (this.year >= 0 && this.year < t.year.length && 0 === t.year[this.year]) {
                    let e = -1;
                    for (let r = this.year - 1; r >= 0; r--)
                        if (1 === t.year[r]) {
                            e = r;
                            break;
                        }
                    if (-1 === e) return null;
                    ((this.year = e),
                        (this.month = 11),
                        (this.day = 31),
                        (this.hour = 23),
                        (this.minute = 59),
                        (this.second = 59),
                        (this.ms = 0));
                }
                if (this.year < 0) return null;
            }
            let s = this.findPrevious(e, f[r][0], t, f[r][2]);
            if (s > 1) {
                let a = r + 1;
                for (; a < f.length;) {
                    let e = f[a][0],
                        r = f[a][2],
                        i = this.getMaxPatternValue(e, t, r);
                    ((this[e] = i), a++);
                }
                if (3 === s) {
                    if ((this[f[r][1]]--, 0 === r)) {
                        let t = this.getLastDayOfMonth(this.year, this.month);
                        this.day > t && (this.day = t);
                    }
                    if (1 === r)
                        if (this.day <= 0) this.day = 1;
                        else {
                            let t = this.year,
                                e = this.month;
                            for (; e < 0;) ((e += 12), t--);
                            for (; e > 11;) ((e -= 12), t++);
                            let r = 1 !== e ? d[e] : new Date(Date.UTC(t, e + 1, 0)).getUTCDate();
                            this.day > r && (this.day = r);
                        }
                    this.apply();
                    let s = f[r][0],
                        a = f[r][2],
                        n = this.getMaxPatternValue(s, t, a);
                    if ("day" === s) {
                        let t = this.getLastDayOfMonth(this.year, this.month);
                        this[s] = Math.min(n, t);
                    } else this[s] = n;
                    if ((this.apply(), 0 === r)) {
                        let e = f[1][2],
                            r = Math.min(
                                this.getMaxPatternValue("day", t, e),
                                this.getLastDayOfMonth(this.year, this.month),
                            );
                        r !== this.day &&
                            ((this.day = r),
                            (this.hour = this.getMaxPatternValue("hour", t, f[2][2])),
                            (this.minute = this.getMaxPatternValue("minute", t, f[3][2])),
                            (this.second = this.getMaxPatternValue("second", t, f[4][2])));
                    }
                    if (0 === r && !t.starYear) {
                        for (; this.year >= 0 && this.year < t.year.length && 0 === t.year[this.year];) this.year--;
                        if (this.year < 0) return null;
                    }
                    return this.recurseBackward(t, e, 0, i + 1);
                }
                if (this.apply()) return this.recurseBackward(t, e, r - 1, i + 1);
            }
            return (r += 1) >= f.length ? this : this.year < 0 ? null : this.recurseBackward(t, e, r, i + 1);
        }
        getMaxPatternValue(t, e, r) {
            if (("day" === t && e.lastDayOfMonth) || ("day" === t && !e.starDOW))
                return this.getLastDayOfMonth(this.year, this.month);
            for (let i = e[t].length - 1; i >= 0; i--) if (e[t][i]) return i - r;
            return e[t].length - 1 - r;
        }
        findPrevious(t, e, r, i) {
            return this._findMatch(t, e, r, i, -1);
        }
        getDate(t) {
            return t || void 0 === this.tz
                ? new Date(this.year, this.month, this.day, this.hour, this.minute, this.second, this.ms)
                : "number" == typeof this.tz
                  ? new Date(
                        Date.UTC(
                            this.year,
                            this.month,
                            this.day,
                            this.hour,
                            this.minute - this.tz,
                            this.second,
                            this.ms,
                        ),
                    )
                  : n(h(this.year, this.month + 1, this.day, this.hour, this.minute, this.second, this.tz), !1);
        }
        getTime() {
            return this.getDate(!1).getTime();
        }
        match(t, e) {
            if (!t.starYear && (this.year < 0 || this.year >= t.year.length || 0 === t.year[this.year])) return !1;
            for (let r = 0; r < f.length; r++) {
                let i = f[r][0],
                    s = f[r][2],
                    a = this[i];
                if (a + s < 0 || a + s >= t[i].length) return !1;
                let n = t[i][a + s];
                if ("day" === i) {
                    if (!n) {
                        for (let e = 0; e < t.nearestWeekdays.length; e++)
                            if (t.nearestWeekdays[e]) {
                                let t = this.getNearestWeekday(this.year, this.month, e - s);
                                if (-1 !== t && t === a) {
                                    n = 1;
                                    break;
                                }
                            }
                    }
                    if (
                        (t.lastWeekday && a === this.getLastWeekday(this.year, this.month) && (n = 1),
                        t.lastDayOfMonth && a === this.getLastDayOfMonth(this.year, this.month) && (n = 1),
                        !t.starDOW)
                    ) {
                        let r = new Date(Date.UTC(this.year, this.month, 1, 0, 0, 0, 0)).getUTCDay(),
                            i = t.dayOfWeek[(r + (a - 1)) % 7];
                        (i && 63 & i && (i = +!!this.isNthWeekdayOfMonth(this.year, this.month, a, i)),
                            (n = t.useAndLogic || e.domAndDow || t.starDOM ? n && i : n || i));
                    }
                }
                if (!n) return !1;
            }
            return !0;
        }
    };
function y(t) {
    return "[object Function]" === Object.prototype.toString.call(t) || "function" == typeof t || t instanceof Function;
}
var c = [],
    g = class {
        name;
        options;
        _states;
        fn;
        getTz() {
            return this.options.timezone || this.options.utcOffset;
        }
        applyDayOffset(t) {
            if (void 0 !== this.options.dayOffset && 0 !== this.options.dayOffset) {
                let e = 24 * this.options.dayOffset * 36e5;
                return new Date(t.getTime() + e);
            }
            return t;
        }
        constructor(t, e, r) {
            let i, s;
            if (y(e)) s = e;
            else if ("object" == typeof e) i = e;
            else if (void 0 !== e)
                throw Error(
                    "Cron: Invalid argument passed for optionsIn. Should be one of function, or object (options).",
                );
            if (y(r)) s = r;
            else if ("object" == typeof r) i = r;
            else if (void 0 !== r)
                throw Error(
                    "Cron: Invalid argument passed for funcIn. Should be one of function, or object (options).",
                );
            if (
                ((this.name = i?.name),
                (this.options = (function (t) {
                    if (
                        (void 0 === t && (t = {}),
                        delete t.name,
                        void 0 !== t.legacyMode && void 0 === t.domAndDow
                            ? (t.domAndDow = !t.legacyMode)
                            : void 0 === t.domAndDow && (t.domAndDow = !1),
                        (t.legacyMode = !t.domAndDow),
                        (t.paused = void 0 !== t.paused && t.paused),
                        (t.maxRuns = void 0 === t.maxRuns ? 1 / 0 : t.maxRuns),
                        (t.catch = void 0 !== t.catch && t.catch),
                        (t.interval = void 0 === t.interval ? 0 : parseInt(t.interval.toString(), 10)),
                        (t.utcOffset = void 0 === t.utcOffset ? void 0 : parseInt(t.utcOffset.toString(), 10)),
                        (t.dayOffset = void 0 === t.dayOffset ? 0 : parseInt(t.dayOffset.toString(), 10)),
                        (t.unref = void 0 !== t.unref && t.unref),
                        (t.mode = void 0 === t.mode ? "auto" : t.mode),
                        (t.alternativeWeekdays = void 0 !== t.alternativeWeekdays && t.alternativeWeekdays),
                        (t.sloppyRanges = void 0 !== t.sloppyRanges && t.sloppyRanges),
                        !["auto", "5-part", "6-part", "7-part", "5-or-6-parts", "6-or-7-parts"].includes(t.mode))
                    )
                        throw Error(
                            "CronOptions: mode must be one of 'auto', '5-part', '6-part', '7-part', '5-or-6-parts', or '6-or-7-parts'.",
                        );
                    if (
                        (t.startAt && (t.startAt = new p(t.startAt, t.timezone)),
                        t.stopAt && (t.stopAt = new p(t.stopAt, t.timezone)),
                        null !== t.interval)
                    ) {
                        if (isNaN(t.interval)) throw Error("CronOptions: Supplied value for interval is not a number");
                        if (t.interval < 0) throw Error("CronOptions: Supplied value for interval can not be negative");
                    }
                    if (void 0 !== t.utcOffset) {
                        if (isNaN(t.utcOffset))
                            throw Error(
                                "CronOptions: Invalid value passed for utcOffset, should be number representing minutes offset from UTC.",
                            );
                        if (t.utcOffset < -870 || t.utcOffset > 870)
                            throw Error("CronOptions: utcOffset out of bounds.");
                        if (void 0 !== t.utcOffset && t.timezone)
                            throw Error("CronOptions: Combining 'utcOffset' with 'timezone' is not allowed.");
                    }
                    if (!0 !== t.unref && !1 !== t.unref)
                        throw Error("CronOptions: Unref should be either true, false or undefined(false).");
                    if (void 0 !== t.dayOffset && 0 !== t.dayOffset && isNaN(t.dayOffset))
                        throw Error(
                            "CronOptions: Invalid value passed for dayOffset, should be a number representing days to offset.",
                        );
                    return t;
                })(i)),
                (this._states = {
                    kill: !1,
                    blocking: !1,
                    previousRun: void 0,
                    currentRun: void 0,
                    once: void 0,
                    currentTimeout: void 0,
                    maxRuns: i ? i.maxRuns : void 0,
                    paused: !!i && i.paused,
                    pattern: new u("* * * * *", void 0, { mode: "auto" }),
                }),
                t && (t instanceof Date || ("string" == typeof t && t.indexOf(":") > 0))
                    ? (this._states.once = new p(t, this.getTz()))
                    : (this._states.pattern = new u(t, this.options.timezone, {
                          mode: this.options.mode,
                          alternativeWeekdays: this.options.alternativeWeekdays,
                          sloppyRanges: this.options.sloppyRanges,
                      })),
                this.name)
            ) {
                if (c.find((t) => t.name === this.name))
                    throw Error("Cron: Tried to initialize new named job '" + this.name + "', but name already taken.");
                c.push(this);
            }
            return (void 0 !== s && y(s) && ((this.fn = s), this.schedule()), this);
        }
        nextRun(t) {
            let e = this._next(t);
            return e ? this.applyDayOffset(e.getDate(!1)) : null;
        }
        nextRuns(t, e) {
            void 0 !== this._states.maxRuns && t > this._states.maxRuns && (t = this._states.maxRuns);
            let r = e || this._states.currentRun || void 0;
            return this._enumerateRuns(t, r, "next");
        }
        previousRuns(t, e) {
            return this._enumerateRuns(t, e || void 0, "previous");
        }
        _enumerateRuns(t, e, r) {
            let i = [],
                s = e ? new p(e, this.getTz()) : null,
                a = "next" === r ? this._next : this._previous;
            for (; t--;) {
                let t = a.call(this, s);
                if (!t) break;
                let e = t.getDate(!1);
                (i.push(this.applyDayOffset(e)), (s = t));
            }
            return i;
        }
        match(t) {
            if (this._states.once) {
                let e = new p(t, this.getTz());
                e.ms = 0;
                let r = new p(this._states.once, this.getTz());
                return ((r.ms = 0), e.getTime() === r.getTime());
            }
            let e = new p(t, this.getTz());
            return ((e.ms = 0), e.match(this._states.pattern, this.options));
        }
        getPattern() {
            if (!this._states.once) return this._states.pattern ? this._states.pattern.pattern : void 0;
        }
        getOnce() {
            return this._states.once ? this._states.once.getDate() : null;
        }
        isRunning() {
            let t = this.nextRun(this._states.currentRun),
                e = !this._states.paused,
                r = void 0 !== this.fn,
                i = !this._states.kill;
            return e && r && i && null !== t;
        }
        isStopped() {
            return this._states.kill;
        }
        isBusy() {
            return this._states.blocking;
        }
        currentRun() {
            return this._states.currentRun ? this._states.currentRun.getDate() : null;
        }
        previousRun() {
            return this._states.previousRun ? this._states.previousRun.getDate() : null;
        }
        msToNext(t) {
            let e = this._next(t);
            return e
                ? t instanceof p || t instanceof Date
                    ? e.getTime() - t.getTime()
                    : e.getTime() - new p(t).getTime()
                : null;
        }
        stop() {
            ((this._states.kill = !0), this._states.currentTimeout && clearTimeout(this._states.currentTimeout));
            let t = c.indexOf(this);
            t >= 0 && c.splice(t, 1);
        }
        pause() {
            return ((this._states.paused = !0), !this._states.kill);
        }
        resume() {
            return ((this._states.paused = !1), !this._states.kill);
        }
        schedule(t) {
            var e;
            if (t && this.fn)
                throw Error("Cron: It is not allowed to schedule two functions using the same Croner instance.");
            t && (this.fn = t);
            let r = this.msToNext(),
                i = this.nextRun(this._states.currentRun);
            return (
                null == r ||
                    isNaN(r) ||
                    null === i ||
                    (r > 3e4 && (r = 3e4),
                    (this._states.currentTimeout = setTimeout(() => this._checkTrigger(i), r)),
                    this._states.currentTimeout &&
                        this.options.unref &&
                        ((e = this._states.currentTimeout),
                        "u" > typeof Deno && "u" > typeof Deno.unrefTimer
                            ? Deno.unrefTimer(e)
                            : e && "u" > typeof e.unref && e.unref())),
                this
            );
        }
        async _trigger(t) {
            ((this._states.blocking = !0), (this._states.currentRun = new p(void 0, this.getTz())));
            try {
                if (this.options.catch)
                    try {
                        void 0 !== this.fn && (await this.fn(this, this.options.context));
                    } catch (t) {
                        if (y(this.options.catch))
                            try {
                                this.options.catch(t, this);
                            } catch {}
                    }
                else void 0 !== this.fn && (await this.fn(this, this.options.context));
            } finally {
                ((this._states.previousRun = new p(t, this.getTz())), (this._states.blocking = !1));
            }
        }
        async trigger() {
            await this._trigger();
        }
        runsLeft() {
            return this._states.maxRuns;
        }
        _checkTrigger(t) {
            let e = new Date(),
                r = !this._states.paused && e.getTime() >= t.getTime(),
                i = this._states.blocking && this.options.protect;
            (r && !i
                ? (void 0 !== this._states.maxRuns && this._states.maxRuns--, this._trigger())
                : r && i && y(this.options.protect) && setTimeout(() => this.options.protect(this), 0),
                this.schedule());
        }
        _next(t) {
            let e = !!(t || this._states.currentRun),
                r = !1;
            (!t &&
                this.options.startAt &&
                this.options.interval &&
                (([t, e] = this._calculatePreviousRun(t, e)), (r = !t)),
                (t = new p(t, this.getTz())),
                this.options.startAt &&
                    t &&
                    t.getTime() < this.options.startAt.getTime() &&
                    (t = this.options.startAt));
            let i = this._states.once || new p(t, this.getTz());
            return (
                r || i === this._states.once || (i = i.increment(this._states.pattern, this.options, e)),
                (this._states.once && this._states.once.getTime() <= t.getTime()) ||
                null === i ||
                (void 0 !== this._states.maxRuns && this._states.maxRuns <= 0) ||
                this._states.kill ||
                (this.options.stopAt && i.getTime() >= this.options.stopAt.getTime())
                    ? null
                    : i
            );
        }
        _previous(t) {
            let e = new p(t, this.getTz());
            this.options.stopAt && e.getTime() > this.options.stopAt.getTime() && (e = this.options.stopAt);
            let r = new p(e, this.getTz());
            return this._states.once
                ? this._states.once.getTime() < e.getTime()
                    ? this._states.once
                    : null
                : null === (r = r.decrement(this._states.pattern, this.options)) ||
                    (this.options.startAt && r.getTime() < this.options.startAt.getTime())
                  ? null
                  : r;
        }
        _calculatePreviousRun(t, e) {
            let r = new p(void 0, this.getTz()),
                i = t;
            if (this.options.startAt.getTime() <= r.getTime()) {
                let t = (i = this.options.startAt).getTime() + 1e3 * this.options.interval;
                for (; t <= r.getTime();)
                    t =
                        (i = new p(i, this.getTz()).increment(this._states.pattern, this.options, !0)).getTime() +
                        1e3 * this.options.interval;
                e = !0;
            }
            return (null === i && (i = void 0), [i, e]);
        }
    };
r.d(e, {}, { l4: g });
