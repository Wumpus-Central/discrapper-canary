n.d(t, { p3: () => eN, Bw: () => i });
var r,
    a,
    o = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"],
    i = (function () {
        function e(e, t) {
            if (0 === t) throw Error("Can't create weekday with n == 0");
            ((this.weekday = e), (this.n = t));
        }
        return (
            (e.fromStr = function (t) {
                return new e(o.indexOf(t));
            }),
            (e.prototype.nth = function (t) {
                return this.n === t ? this : new e(this.weekday, t);
            }),
            (e.prototype.equals = function (e) {
                return this.weekday === e.weekday && this.n === e.n;
            }),
            (e.prototype.toString = function () {
                var e = o[this.weekday];
                return (this.n && (e = (this.n > 0 ? "+" : "") + String(this.n) + e), e);
            }),
            (e.prototype.getJsWeekday = function () {
                return 6 === this.weekday ? 0 : this.weekday + 1;
            }),
            e
        );
    })(),
    u = function (e) {
        return null != e;
    },
    l = function (e) {
        return "number" == typeof e;
    },
    s = function (e) {
        return "string" == typeof e && o.includes(e);
    },
    c = Array.isArray,
    f = function (e, t) {
        (void 0 === t && (t = e), 1 == arguments.length && ((t = e), (e = 0)));
        for (var n = [], r = e; r < t; r++) n.push(r);
        return n;
    },
    d = function (e, t) {
        var n = 0,
            r = [];
        if (c(e)) for (; n < t; n++) r[n] = [].concat(e);
        else for (; n < t; n++) r[n] = e;
        return r;
    };
function h(e, t, n) {
    void 0 === n && (n = " ");
    var r = String(e);
    return ((t |= 0), r.length > t)
        ? String(r)
        : ((t -= r.length) > n.length && (n += d(n, t / n.length)), n.slice(0, t) + String(r));
}
var p = function (e, t, n) {
        var r = e.split(t);
        return n ? r.slice(0, n).concat([r.slice(n).join(t)]) : r;
    },
    y = function (e, t) {
        var n = e % t;
        return n * t < 0 ? n + t : n;
    },
    m = function (e, t) {
        return { div: Math.floor(e / t), mod: y(e, t) };
    },
    v = function (e) {
        return !u(e) || 0 === e.length;
    },
    g = function (e) {
        return !v(e);
    },
    b = function (e, t) {
        return g(e) && -1 !== e.indexOf(t);
    },
    w = function (e, t, n, r, a, o) {
        return (
            void 0 === r && (r = 0),
            void 0 === a && (a = 0),
            void 0 === o && (o = 0),
            new Date(Date.UTC(e, t - 1, n, r, a, o))
        );
    },
    _ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    k = w(1970, 1, 1),
    x = [6, 0, 1, 2, 3, 4, 5],
    S = function (e) {
        return (e % 4 == 0 && e % 100 != 0) || e % 400 == 0;
    },
    O = function (e) {
        return e instanceof Date;
    },
    E = function (e) {
        return O(e) && !isNaN(e.getTime());
    },
    T = function (e) {
        return 60 * e.getTimezoneOffset() * 1e3;
    },
    C = function (e) {
        var t, n;
        return ((t = e), (n = k), Math.round((t.getTime() - T(t) - (n.getTime() - T(n))) / 864e5));
    },
    R = function (e) {
        return new Date(k.getTime() + 864e5 * e);
    },
    A = function (e) {
        var t = e.getUTCMonth();
        return 1 === t && S(e.getUTCFullYear()) ? 29 : _[t];
    },
    M = function (e) {
        return x[e.getUTCDay()];
    },
    P = function (e, t) {
        var n = w(e, t + 1, 1);
        return [M(n), A(n)];
    },
    D = function (e, t) {
        return (
            (t = t || e),
            new Date(
                Date.UTC(
                    e.getUTCFullYear(),
                    e.getUTCMonth(),
                    e.getUTCDate(),
                    t.getHours(),
                    t.getMinutes(),
                    t.getSeconds(),
                    t.getMilliseconds(),
                ),
            )
        );
    },
    j = function (e) {
        return new Date(e.getTime());
    },
    N = function (e) {
        for (var t = [], n = 0; n < e.length; n++) t.push(j(e[n]));
        return t;
    },
    L = function (e) {
        e.sort(function (e, t) {
            return e.getTime() - t.getTime();
        });
    },
    z = function (e, t) {
        void 0 === t && (t = !0);
        var n = new Date(e);
        return [
            h(n.getUTCFullYear().toString(), 4, "0"),
            h(n.getUTCMonth() + 1, 2, "0"),
            h(n.getUTCDate(), 2, "0"),
            "T",
            h(n.getUTCHours(), 2, "0"),
            h(n.getUTCMinutes(), 2, "0"),
            h(n.getUTCSeconds(), 2, "0"),
            t ? "Z" : "",
        ].join("");
    },
    U = function (e) {
        var t = /^(\d{4})(\d{2})(\d{2})(T(\d{2})(\d{2})(\d{2})Z?)?$/.exec(e);
        if (!t) throw Error("Invalid UNTIL value: ".concat(e));
        return new Date(
            Date.UTC(
                parseInt(t[1], 10),
                parseInt(t[2], 10) - 1,
                parseInt(t[3], 10),
                parseInt(t[5], 10) || 0,
                parseInt(t[6], 10) || 0,
                parseInt(t[7], 10) || 0,
            ),
        );
    },
    I = function (e, t) {
        return e.toLocaleString("sv-SE", { timeZone: t }).replace(" ", "T") + "Z";
    },
    Y = function (e, t) {
        var n = new Date(I(e, Intl.DateTimeFormat().resolvedOptions().timeZone)),
            r = new Date(I(e, null != t ? t : "UTC")).getTime() - n.getTime();
        return new Date(e.getTime() - r);
    },
    F = (function () {
        function e(e, t) {
            ((this.minDate = null),
                (this.maxDate = null),
                (this._result = []),
                (this.total = 0),
                (this.method = e),
                (this.args = t),
                "between" === e
                    ? ((this.maxDate = t.inc ? t.before : new Date(t.before.getTime() - 1)),
                      (this.minDate = t.inc ? t.after : new Date(t.after.getTime() + 1)))
                    : "before" === e
                      ? (this.maxDate = t.inc ? t.dt : new Date(t.dt.getTime() - 1))
                      : "after" === e && (this.minDate = t.inc ? t.dt : new Date(t.dt.getTime() + 1)));
        }
        return (
            (e.prototype.accept = function (e) {
                ++this.total;
                var t = this.minDate && e < this.minDate,
                    n = this.maxDate && e > this.maxDate;
                if ("between" === this.method) {
                    if (t) return !0;
                    if (n) return !1;
                } else if ("before" === this.method) {
                    if (n) return !1;
                } else if ("after" === this.method) return !!t || (this.add(e), !1);
                return this.add(e);
            }),
            (e.prototype.add = function (e) {
                return (this._result.push(e), !0);
            }),
            (e.prototype.getValue = function () {
                var e = this._result;
                switch (this.method) {
                    case "all":
                    case "between":
                        return e;
                    default:
                        return e.length ? e[e.length - 1] : null;
                }
            }),
            (e.prototype.clone = function () {
                return new e(this.method, this.args);
            }),
            e
        );
    })(),
    W = n(56636),
    B = (function (e) {
        function t(t, n, r) {
            var a = e.call(this, t, n) || this;
            return ((a.iterator = r), a);
        }
        return (
            (0, W.C6)(t, e),
            (t.prototype.add = function (e) {
                return !!this.iterator(e, this._result.length) && (this._result.push(e), !0);
            }),
            t
        );
    })(F);
let H = {
    dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    monthNames: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ],
    tokens: {
        SKIP: /^[ \r\n\t]+|^\.$/,
        number: /^[1-9][0-9]*/,
        numberAsText: /^(one|two|three)/i,
        every: /^every/i,
        "day(s)": /^days?/i,
        "weekday(s)": /^weekdays?/i,
        "week(s)": /^weeks?/i,
        "hour(s)": /^hours?/i,
        "minute(s)": /^minutes?/i,
        "month(s)": /^months?/i,
        "year(s)": /^years?/i,
        on: /^(on|in)/i,
        at: /^(at)/i,
        the: /^the/i,
        first: /^first/i,
        second: /^second/i,
        third: /^third/i,
        nth: /^([1-9][0-9]*)(\.|th|nd|rd|st)/i,
        last: /^last/i,
        for: /^for/i,
        "time(s)": /^times?/i,
        until: /^(un)?til/i,
        monday: /^mo(n(day)?)?/i,
        tuesday: /^tu(e(s(day)?)?)?/i,
        wednesday: /^we(d(n(esday)?)?)?/i,
        thursday: /^th(u(r(sday)?)?)?/i,
        friday: /^fr(i(day)?)?/i,
        saturday: /^sa(t(urday)?)?/i,
        sunday: /^su(n(day)?)?/i,
        january: /^jan(uary)?/i,
        february: /^feb(ruary)?/i,
        march: /^mar(ch)?/i,
        april: /^apr(il)?/i,
        may: /^may/i,
        june: /^june?/i,
        july: /^july?/i,
        august: /^aug(ust)?/i,
        september: /^sep(t(ember)?)?/i,
        october: /^oct(ober)?/i,
        november: /^nov(ember)?/i,
        december: /^dec(ember)?/i,
        comma: /^(,\s*|(and|or)\s*)+/i,
    },
};
var Z = function (e, t) {
        return -1 !== e.indexOf(t);
    },
    q = function (e) {
        return e.toString();
    },
    $ = function (e, t, n) {
        return "".concat(t, " ").concat(n, ", ").concat(e);
    },
    V = (function () {
        function e(e, t, n, r) {
            if (
                (void 0 === t && (t = q),
                void 0 === n && (n = H),
                void 0 === r && (r = $),
                (this.text = []),
                (this.language = n || H),
                (this.gettext = t),
                (this.dateFormatter = r),
                (this.rrule = e),
                (this.options = e.options),
                (this.origOptions = e.origOptions),
                this.origOptions.bymonthday)
            ) {
                var a = [].concat(this.options.bymonthday),
                    o = [].concat(this.options.bynmonthday);
                (a.sort(function (e, t) {
                    return e - t;
                }),
                    o.sort(function (e, t) {
                        return t - e;
                    }),
                    (this.bymonthday = a.concat(o)),
                    this.bymonthday.length || (this.bymonthday = null));
            }
            if (u(this.origOptions.byweekday)) {
                var i = c(this.origOptions.byweekday) ? this.origOptions.byweekday : [this.origOptions.byweekday],
                    l = String(i);
                this.byweekday = {
                    allWeeks: i.filter(function (e) {
                        return !e.n;
                    }),
                    someWeeks: i.filter(function (e) {
                        return !!e.n;
                    }),
                    isWeekdays:
                        -1 !== l.indexOf("MO") &&
                        -1 !== l.indexOf("TU") &&
                        -1 !== l.indexOf("WE") &&
                        -1 !== l.indexOf("TH") &&
                        -1 !== l.indexOf("FR") &&
                        -1 === l.indexOf("SA") &&
                        -1 === l.indexOf("SU"),
                    isEveryDay:
                        -1 !== l.indexOf("MO") &&
                        -1 !== l.indexOf("TU") &&
                        -1 !== l.indexOf("WE") &&
                        -1 !== l.indexOf("TH") &&
                        -1 !== l.indexOf("FR") &&
                        -1 !== l.indexOf("SA") &&
                        -1 !== l.indexOf("SU"),
                };
                var s = function (e, t) {
                    return e.weekday - t.weekday;
                };
                (this.byweekday.allWeeks.sort(s),
                    this.byweekday.someWeeks.sort(s),
                    this.byweekday.allWeeks.length || (this.byweekday.allWeeks = null),
                    this.byweekday.someWeeks.length || (this.byweekday.someWeeks = null));
            } else this.byweekday = null;
        }
        return (
            (e.isFullyConvertible = function (t) {
                if (!(t.options.freq in e.IMPLEMENTED) || (t.origOptions.until && t.origOptions.count)) return !1;
                for (var n in t.origOptions) {
                    if (Z(["dtstart", "wkst", "freq"], n)) break;
                    if (!Z(e.IMPLEMENTED[t.options.freq], n)) return !1;
                }
                return !0;
            }),
            (e.prototype.isFullyConvertible = function () {
                return e.isFullyConvertible(this.rrule);
            }),
            (e.prototype.toString = function () {
                var t = this.gettext;
                if (!(this.options.freq in e.IMPLEMENTED))
                    return t("RRule error: Unable to fully convert this rrule to text");
                if (((this.text = [t("every")]), this[eN.FREQUENCIES[this.options.freq]](), this.options.until)) {
                    this.add(t("until"));
                    var n = this.options.until;
                    this.add(
                        this.dateFormatter(
                            n.getUTCFullYear(),
                            this.language.monthNames[n.getUTCMonth()],
                            n.getUTCDate(),
                        ),
                    );
                } else
                    this.options.count &&
                        this.add(t("for"))
                            .add(this.options.count.toString())
                            .add(t(this.plural(this.options.count) ? "times" : "time"));
                return (this.isFullyConvertible() || this.add(t("(~ approximate)")), this.text.join(""));
            }),
            (e.prototype.HOURLY = function () {
                var e = this.gettext;
                (1 !== this.options.interval && this.add(this.options.interval.toString()),
                    this.add(e(this.plural(this.options.interval) ? "hours" : "hour")));
            }),
            (e.prototype.MINUTELY = function () {
                var e = this.gettext;
                (1 !== this.options.interval && this.add(this.options.interval.toString()),
                    this.add(e(this.plural(this.options.interval) ? "minutes" : "minute")));
            }),
            (e.prototype.DAILY = function () {
                var e = this.gettext;
                (1 !== this.options.interval && this.add(this.options.interval.toString()),
                    this.byweekday && this.byweekday.isWeekdays
                        ? this.add(e(this.plural(this.options.interval) ? "weekdays" : "weekday"))
                        : this.add(e(this.plural(this.options.interval) ? "days" : "day")),
                    this.origOptions.bymonth && (this.add(e("in")), this._bymonth()),
                    this.bymonthday
                        ? this._bymonthday()
                        : this.byweekday
                          ? this._byweekday()
                          : this.origOptions.byhour && this._byhour());
            }),
            (e.prototype.WEEKLY = function () {
                var e = this.gettext;
                (1 !== this.options.interval &&
                    this.add(this.options.interval.toString()).add(
                        e(this.plural(this.options.interval) ? "weeks" : "week"),
                    ),
                    this.byweekday && this.byweekday.isWeekdays
                        ? 1 === this.options.interval
                            ? this.add(e(this.plural(this.options.interval) ? "weekdays" : "weekday"))
                            : this.add(e("on")).add(e("weekdays"))
                        : this.byweekday && this.byweekday.isEveryDay
                          ? this.add(e(this.plural(this.options.interval) ? "days" : "day"))
                          : (1 === this.options.interval && this.add(e("week")),
                            this.origOptions.bymonth && (this.add(e("in")), this._bymonth()),
                            this.bymonthday ? this._bymonthday() : this.byweekday && this._byweekday()));
            }),
            (e.prototype.MONTHLY = function () {
                var e = this.gettext;
                (this.origOptions.bymonth
                    ? (1 !== this.options.interval &&
                          (this.add(this.options.interval.toString()).add(e("months")),
                          this.plural(this.options.interval) && this.add(e("in"))),
                      this._bymonth())
                    : (1 !== this.options.interval && this.add(this.options.interval.toString()),
                      this.add(e(this.plural(this.options.interval) ? "months" : "month"))),
                    this.bymonthday
                        ? this._bymonthday()
                        : this.byweekday && this.byweekday.isWeekdays
                          ? this.add(e("on")).add(e("weekdays"))
                          : this.byweekday && this._byweekday());
            }),
            (e.prototype.YEARLY = function () {
                var e = this.gettext;
                (this.origOptions.bymonth
                    ? (1 !== this.options.interval &&
                          (this.add(this.options.interval.toString()), this.add(e("years"))),
                      this._bymonth())
                    : (1 !== this.options.interval && this.add(this.options.interval.toString()),
                      this.add(e(this.plural(this.options.interval) ? "years" : "year"))),
                    this.bymonthday ? this._bymonthday() : this.byweekday && this._byweekday(),
                    this.options.byyearday &&
                        this.add(e("on the"))
                            .add(this.list(this.options.byyearday, this.nth, e("and")))
                            .add(e("day")),
                    this.options.byweekno &&
                        this.add(e("in"))
                            .add(e(this.plural(this.options.byweekno.length) ? "weeks" : "week"))
                            .add(this.list(this.options.byweekno, void 0, e("and"))));
            }),
            (e.prototype._bymonthday = function () {
                var e = this.gettext;
                this.byweekday && this.byweekday.allWeeks
                    ? this.add(e("on"))
                          .add(this.list(this.byweekday.allWeeks, this.weekdaytext, e("or")))
                          .add(e("the"))
                          .add(this.list(this.bymonthday, this.nth, e("or")))
                    : this.add(e("on the")).add(this.list(this.bymonthday, this.nth, e("and")));
            }),
            (e.prototype._byweekday = function () {
                var e = this.gettext;
                (this.byweekday.allWeeks &&
                    !this.byweekday.isWeekdays &&
                    this.add(e("on")).add(this.list(this.byweekday.allWeeks, this.weekdaytext)),
                    this.byweekday.someWeeks &&
                        (this.byweekday.allWeeks && this.add(e("and")),
                        this.add(e("on the")).add(this.list(this.byweekday.someWeeks, this.weekdaytext, e("and")))));
            }),
            (e.prototype._byhour = function () {
                var e = this.gettext;
                this.add(e("at")).add(this.list(this.origOptions.byhour, void 0, e("and")));
            }),
            (e.prototype._bymonth = function () {
                this.add(this.list(this.options.bymonth, this.monthtext, this.gettext("and")));
            }),
            (e.prototype.nth = function (e) {
                e = parseInt(e.toString(), 10);
                var t,
                    n = this.gettext;
                if (-1 === e) return n("last");
                var r = Math.abs(e);
                switch (r) {
                    case 1:
                    case 21:
                    case 31:
                        t = r + n("st");
                        break;
                    case 2:
                    case 22:
                        t = r + n("nd");
                        break;
                    case 3:
                    case 23:
                        t = r + n("rd");
                        break;
                    default:
                        t = r + n("th");
                }
                return e < 0 ? t + " " + n("last") : t;
            }),
            (e.prototype.monthtext = function (e) {
                return this.language.monthNames[e - 1];
            }),
            (e.prototype.weekdaytext = function (e) {
                var t = l(e) ? (e + 1) % 7 : e.getJsWeekday();
                return (e.n ? this.nth(e.n) + " " : "") + this.language.dayNames[t];
            }),
            (e.prototype.plural = function (e) {
                return e % 100 != 1;
            }),
            (e.prototype.add = function (e) {
                return (this.text.push(" "), this.text.push(e), this);
            }),
            (e.prototype.list = function (e, t, n, r) {
                var a = this;
                (void 0 === r && (r = ","),
                    c(e) || (e = [e]),
                    (t =
                        t ||
                        function (e) {
                            return e.toString();
                        }));
                var o = function (e) {
                    return t && t.call(a, e);
                };
                if (!n) return e.map(o).join(r + " ");
                for (var i = e.map(o), u = r, l = "", s = 0; s < i.length; s++)
                    (0 !== s && (s === i.length - 1 ? (l += " " + n + " ") : (l += u + " ")), (l += i[s]));
                return l;
            }),
            e
        );
    })(),
    G = (function () {
        function e(e) {
            ((this.done = !0), (this.rules = e));
        }
        return (
            (e.prototype.start = function (e) {
                return ((this.text = e), (this.done = !1), this.nextSymbol());
            }),
            (e.prototype.isDone = function () {
                return this.done && null === this.symbol;
            }),
            (e.prototype.nextSymbol = function () {
                ((this.symbol = null), (this.value = null));
                do {
                    if (this.done) return !1;
                    for (var e in ((t = null), this.rules)) {
                        var t,
                            n,
                            r = this.rules[e].exec(this.text);
                        r && (null === t || r[0].length > t[0].length) && ((t = r), (n = e));
                    }
                    if (
                        (null != t &&
                            ((this.text = this.text.substr(t[0].length)), "" === this.text && (this.done = !0)),
                        null == t)
                    ) {
                        ((this.done = !0), (this.symbol = null), (this.value = null));
                        return;
                    }
                } while ("SKIP" === n);
                return ((this.symbol = n), (this.value = t), !0);
            }),
            (e.prototype.accept = function (e) {
                if (this.symbol === e) {
                    if (this.value) {
                        var t = this.value;
                        return (this.nextSymbol(), t);
                    }
                    return (this.nextSymbol(), !0);
                }
                return !1;
            }),
            (e.prototype.acceptNumber = function () {
                return this.accept("number");
            }),
            (e.prototype.expect = function (e) {
                if (this.accept(e)) return !0;
                throw Error("expected " + e + " but found " + this.symbol);
            }),
            e
        );
    })();
function X(e, t) {
    void 0 === t && (t = H);
    var n = {},
        r = new G(t.tokens);
    if (!r.start(e)) return null;
    return (
        (function () {
            r.expect("every");
            var e = r.acceptNumber();
            if ((e && (n.interval = parseInt(e[0], 10)), r.isDone())) throw Error("Unexpected end");
            switch (r.symbol) {
                case "day(s)":
                    ((n.freq = eN.DAILY),
                        r.nextSymbol() &&
                            ((function () {
                                if (r.accept("at"))
                                    do {
                                        var e = r.acceptNumber();
                                        if (!e) throw Error("Unexpected symbol " + r.symbol + ", expected hour");
                                        for (n.byhour = [parseInt(e[0], 10)]; r.accept("comma");) {
                                            if (!(e = r.acceptNumber()))
                                                throw Error("Unexpected symbol " + r.symbol + "; expected hour");
                                            n.byhour.push(parseInt(e[0], 10));
                                        }
                                    } while (r.accept("comma") || r.accept("at"));
                            })(),
                            l()));
                    break;
                case "weekday(s)":
                    ((n.freq = eN.WEEKLY), (n.byweekday = [eN.MO, eN.TU, eN.WE, eN.TH, eN.FR]), r.nextSymbol(), l());
                    break;
                case "week(s)":
                    ((n.freq = eN.WEEKLY), r.nextSymbol() && (a(), l()));
                    break;
                case "hour(s)":
                    ((n.freq = eN.HOURLY), r.nextSymbol() && (a(), l()));
                    break;
                case "minute(s)":
                    ((n.freq = eN.MINUTELY), r.nextSymbol() && (a(), l()));
                    break;
                case "month(s)":
                    ((n.freq = eN.MONTHLY), r.nextSymbol() && (a(), l()));
                    break;
                case "year(s)":
                    ((n.freq = eN.YEARLY), r.nextSymbol() && (a(), l()));
                    break;
                case "monday":
                case "tuesday":
                case "wednesday":
                case "thursday":
                case "friday":
                case "saturday":
                case "sunday":
                    if (
                        ((n.freq = eN.WEEKLY),
                        (n.byweekday = [eN[r.symbol.substr(0, 2).toUpperCase()]]),
                        !r.nextSymbol())
                    )
                        return;
                    for (; r.accept("comma");) {
                        if (r.isDone()) throw Error("Unexpected end");
                        var t = i();
                        if (!t) throw Error("Unexpected symbol " + r.symbol + ", expected weekday");
                        (n.byweekday.push(eN[t]), r.nextSymbol());
                    }
                    ((function () {
                        (r.accept("on"), r.accept("the"));
                        var e = u();
                        if (e)
                            for (n.bymonthday = [e], r.nextSymbol(); r.accept("comma");) {
                                if (!(e = u())) throw Error("Unexpected symbol " + r.symbol + "; expected monthday");
                                (n.bymonthday.push(e), r.nextSymbol());
                            }
                    })(),
                        l());
                    break;
                case "january":
                case "february":
                case "march":
                case "april":
                case "may":
                case "june":
                case "july":
                case "august":
                case "september":
                case "october":
                case "november":
                case "december":
                    if (((n.freq = eN.YEARLY), (n.bymonth = [o()]), !r.nextSymbol())) return;
                    for (; r.accept("comma");) {
                        if (r.isDone()) throw Error("Unexpected end");
                        var s = o();
                        if (!s) throw Error("Unexpected symbol " + r.symbol + ", expected month");
                        (n.bymonth.push(s), r.nextSymbol());
                    }
                    (a(), l());
                    break;
                default:
                    throw Error("Unknown symbol");
            }
        })(),
        n
    );
    function a() {
        var e = r.accept("on"),
            t = r.accept("the");
        if (e || t)
            do {
                var a = u(),
                    l = i(),
                    s = o();
                if (a)
                    l
                        ? (r.nextSymbol(), n.byweekday || (n.byweekday = []), n.byweekday.push(eN[l].nth(a)))
                        : (n.bymonthday || (n.bymonthday = []), n.bymonthday.push(a), r.accept("day(s)"));
                else if (l) (r.nextSymbol(), n.byweekday || (n.byweekday = []), n.byweekday.push(eN[l]));
                else if ("weekday(s)" === r.symbol)
                    (r.nextSymbol(), n.byweekday || (n.byweekday = [eN.MO, eN.TU, eN.WE, eN.TH, eN.FR]));
                else if ("week(s)" === r.symbol) {
                    r.nextSymbol();
                    var c = r.acceptNumber();
                    if (!c) throw Error("Unexpected symbol " + r.symbol + ", expected week number");
                    for (n.byweekno = [parseInt(c[0], 10)]; r.accept("comma");) {
                        if (!(c = r.acceptNumber()))
                            throw Error("Unexpected symbol " + r.symbol + "; expected monthday");
                        n.byweekno.push(parseInt(c[0], 10));
                    }
                } else {
                    if (!s) return;
                    (r.nextSymbol(), n.bymonth || (n.bymonth = []), n.bymonth.push(s));
                }
            } while (r.accept("comma") || r.accept("the") || r.accept("on"));
    }
    function o() {
        switch (r.symbol) {
            case "january":
                return 1;
            case "february":
                return 2;
            case "march":
                return 3;
            case "april":
                return 4;
            case "may":
                return 5;
            case "june":
                return 6;
            case "july":
                return 7;
            case "august":
                return 8;
            case "september":
                return 9;
            case "october":
                return 10;
            case "november":
                return 11;
            case "december":
                return 12;
            default:
                return !1;
        }
    }
    function i() {
        switch (r.symbol) {
            case "monday":
            case "tuesday":
            case "wednesday":
            case "thursday":
            case "friday":
            case "saturday":
            case "sunday":
                return r.symbol.substr(0, 2).toUpperCase();
            default:
                return !1;
        }
    }
    function u() {
        switch (r.symbol) {
            case "last":
                return (r.nextSymbol(), -1);
            case "first":
                return (r.nextSymbol(), 1);
            case "second":
                return (r.nextSymbol(), r.accept("last") ? -2 : 2);
            case "third":
                return (r.nextSymbol(), r.accept("last") ? -3 : 3);
            case "nth":
                var e = parseInt(r.value[1], 10);
                if (e < -366 || e > 366) throw Error("Nth out of range: " + e);
                return (r.nextSymbol(), r.accept("last") ? -e : e);
            default:
                return !1;
        }
    }
    function l() {
        if ("until" === r.symbol) {
            var e = Date.parse(r.text);
            if (!e) throw Error("Cannot parse until date:" + r.text);
            n.until = new Date(e);
        } else r.accept("for") && ((n.count = parseInt(r.value[0], 10)), r.expect("number"));
    }
}
function Q(e) {
    return e < a.HOURLY;
}
(((r = a || (a = {}))[(r.YEARLY = 0)] = "YEARLY"),
    (r[(r.MONTHLY = 1)] = "MONTHLY"),
    (r[(r.WEEKLY = 2)] = "WEEKLY"),
    (r[(r.DAILY = 3)] = "DAILY"),
    (r[(r.HOURLY = 4)] = "HOURLY"),
    (r[(r.MINUTELY = 5)] = "MINUTELY"),
    (r[(r.SECONDLY = 6)] = "SECONDLY"));
var K = ["count", "until", "interval", "byweekday", "bymonthday", "bymonth"];
((V.IMPLEMENTED = []),
    (V.IMPLEMENTED[a.HOURLY] = K),
    (V.IMPLEMENTED[a.MINUTELY] = K),
    (V.IMPLEMENTED[a.DAILY] = ["byhour"].concat(K)),
    (V.IMPLEMENTED[a.WEEKLY] = K),
    (V.IMPLEMENTED[a.MONTHLY] = K),
    (V.IMPLEMENTED[a.YEARLY] = ["byweekno", "byyearday"].concat(K)));
var J = V.isFullyConvertible,
    ee = (function () {
        function e(e, t, n, r) {
            ((this.hour = e), (this.minute = t), (this.second = n), (this.millisecond = r || 0));
        }
        return (
            (e.prototype.getHours = function () {
                return this.hour;
            }),
            (e.prototype.getMinutes = function () {
                return this.minute;
            }),
            (e.prototype.getSeconds = function () {
                return this.second;
            }),
            (e.prototype.getMilliseconds = function () {
                return this.millisecond;
            }),
            (e.prototype.getTime = function () {
                return (60 * this.hour * 60 + 60 * this.minute + this.second) * 1e3 + this.millisecond;
            }),
            e
        );
    })(),
    et = (function (e) {
        function t(t, n, r, a, o, i, u) {
            var l = e.call(this, a, o, i, u) || this;
            return ((l.year = t), (l.month = n), (l.day = r), l);
        }
        return (
            (0, W.C6)(t, e),
            (t.fromDate = function (e) {
                return new this(
                    e.getUTCFullYear(),
                    e.getUTCMonth() + 1,
                    e.getUTCDate(),
                    e.getUTCHours(),
                    e.getUTCMinutes(),
                    e.getUTCSeconds(),
                    e.valueOf() % 1e3,
                );
            }),
            (t.prototype.getWeekday = function () {
                return M(new Date(this.getTime()));
            }),
            (t.prototype.getTime = function () {
                return new Date(
                    Date.UTC(
                        this.year,
                        this.month - 1,
                        this.day,
                        this.hour,
                        this.minute,
                        this.second,
                        this.millisecond,
                    ),
                ).getTime();
            }),
            (t.prototype.getDay = function () {
                return this.day;
            }),
            (t.prototype.getMonth = function () {
                return this.month;
            }),
            (t.prototype.getYear = function () {
                return this.year;
            }),
            (t.prototype.addYears = function (e) {
                this.year += e;
            }),
            (t.prototype.addMonths = function (e) {
                if (((this.month += e), this.month > 12)) {
                    var t = Math.floor(this.month / 12),
                        n = y(this.month, 12);
                    ((this.month = n), (this.year += t), 0 === this.month && ((this.month = 12), --this.year));
                }
            }),
            (t.prototype.addWeekly = function (e, t) {
                (t > this.getWeekday()
                    ? (this.day += -(this.getWeekday() + 1 + (6 - t)) + 7 * e)
                    : (this.day += -(this.getWeekday() - t) + 7 * e),
                    this.fixDay());
            }),
            (t.prototype.addDaily = function (e) {
                ((this.day += e), this.fixDay());
            }),
            (t.prototype.addHours = function (e, t, n) {
                for (t && (this.hour += Math.floor((23 - this.hour) / e) * e); ;) {
                    this.hour += e;
                    var r = m(this.hour, 24),
                        a = r.div,
                        o = r.mod;
                    if ((a && ((this.hour = o), this.addDaily(a)), v(n) || b(n, this.hour))) break;
                }
            }),
            (t.prototype.addMinutes = function (e, t, n, r) {
                for (t && (this.minute += Math.floor((1439 - (60 * this.hour + this.minute)) / e) * e); ;) {
                    this.minute += e;
                    var a = m(this.minute, 60),
                        o = a.div,
                        i = a.mod;
                    if (
                        (o && ((this.minute = i), this.addHours(o, !1, n)),
                        (v(n) || b(n, this.hour)) && (v(r) || b(r, this.minute)))
                    )
                        break;
                }
            }),
            (t.prototype.addSeconds = function (e, t, n, r, a) {
                for (
                    t &&
                    (this.second += Math.floor((86399 - (3600 * this.hour + 60 * this.minute + this.second)) / e) * e);
                    ;
                ) {
                    this.second += e;
                    var o = m(this.second, 60),
                        i = o.div,
                        u = o.mod;
                    if (
                        (i && ((this.second = u), this.addMinutes(i, !1, n, r)),
                        (v(n) || b(n, this.hour)) && (v(r) || b(r, this.minute)) && (v(a) || b(a, this.second)))
                    )
                        break;
                }
            }),
            (t.prototype.fixDay = function () {
                if (!(this.day <= 28)) {
                    var e = P(this.year, this.month - 1)[1];
                    if (!(this.day <= e))
                        for (; this.day > e;) {
                            if (
                                ((this.day -= e),
                                ++this.month,
                                13 === this.month && ((this.month = 1), ++this.year, this.year > 9999))
                            )
                                return;
                            e = P(this.year, this.month - 1)[1];
                        }
                }
            }),
            (t.prototype.add = function (e, t) {
                var n = e.freq,
                    r = e.interval,
                    o = e.wkst,
                    i = e.byhour,
                    u = e.byminute,
                    l = e.bysecond;
                switch (n) {
                    case a.YEARLY:
                        return this.addYears(r);
                    case a.MONTHLY:
                        return this.addMonths(r);
                    case a.WEEKLY:
                        return this.addWeekly(r, o);
                    case a.DAILY:
                        return this.addDaily(r);
                    case a.HOURLY:
                        return this.addHours(r, t, i);
                    case a.MINUTELY:
                        return this.addMinutes(r, t, i, u);
                    case a.SECONDLY:
                        return this.addSeconds(r, t, i, u, l);
                }
            }),
            t
        );
    })(ee);
function en(e) {
    for (var t = [], n = Object.keys(e), r = 0; r < n.length; r++) {
        var a = n[r];
        (b(ej, a) || t.push(a), O(e[a]) && !E(e[a]) && t.push(a));
    }
    if (t.length) throw Error("Invalid options: " + t.join(", "));
    return (0, W.Cl)({}, e);
}
function er(e) {
    var t = e
        .split("\n")
        .map(eo)
        .filter(function (e) {
            return null !== e;
        });
    return (0, W.Cl)((0, W.Cl)({}, t[0]), t[1]);
}
function ea(e) {
    var t = {},
        n = /DTSTART(?:;TZID=([^:=]+?))?(?::|=)([^;\s]+)/i.exec(e);
    if (!n) return t;
    var r = n[1],
        a = n[2];
    return (r && (t.tzid = r), (t.dtstart = U(a)), t);
}
function eo(e) {
    if (!(e = e.replace(/^\s+|\s+$/, "")).length) return null;
    var t = /^([A-Z]+?)[:;]/.exec(e.toUpperCase());
    if (!t) return ei(e);
    var n = t[1];
    switch (n.toUpperCase()) {
        case "RRULE":
        case "EXRULE":
            return ei(e);
        case "DTSTART":
            return ea(e);
        default:
            throw Error("Unsupported RFC prop ".concat(n, " in ").concat(e));
    }
}
function ei(e) {
    var t = ea(e.replace(/^RRULE:/i, ""));
    return (
        e
            .replace(/^(?:RRULE|EXRULE):/i, "")
            .split(";")
            .forEach(function (n) {
                var r = n.split("="),
                    o = r[0],
                    u = r[1];
                switch (o.toUpperCase()) {
                    case "FREQ":
                        t.freq = a[u.toUpperCase()];
                        break;
                    case "WKST":
                        t.wkst = eP[u.toUpperCase()];
                        break;
                    case "COUNT":
                    case "INTERVAL":
                    case "BYSETPOS":
                    case "BYMONTH":
                    case "BYMONTHDAY":
                    case "BYYEARDAY":
                    case "BYWEEKNO":
                    case "BYHOUR":
                    case "BYMINUTE":
                    case "BYSECOND":
                        var l,
                            s = -1 !== (l = u).indexOf(",") ? l.split(",").map(eu) : eu(l);
                        t[o.toLowerCase()] = s;
                        break;
                    case "BYWEEKDAY":
                    case "BYDAY":
                        t.byweekday = u.split(",").map(function (e) {
                            if (2 === e.length) return eP[e];
                            var t = e.match(/^([+-]?\d{1,2})([A-Z]{2})$/);
                            if (!t || t.length < 3) throw SyntaxError("Invalid weekday string: ".concat(e));
                            var n = Number(t[1]);
                            return new i(eP[t[2]].weekday, n);
                        });
                        break;
                    case "DTSTART":
                    case "TZID":
                        var c = ea(e);
                        ((t.tzid = c.tzid), (t.dtstart = c.dtstart));
                        break;
                    case "UNTIL":
                        t.until = U(u);
                        break;
                    case "BYEASTER":
                        t.byeaster = Number(u);
                        break;
                    default:
                        throw Error("Unknown RRULE property '" + o + "'");
                }
            }),
        t
    );
}
function eu(e) {
    return /^[+-]?\d+$/.test(e) ? Number(e) : e;
}
var el = (function () {
    function e(e, t) {
        if (isNaN(e.getTime())) throw RangeError("Invalid date passed to DateWithZone");
        ((this.date = e), (this.tzid = t));
    }
    return (
        Object.defineProperty(e.prototype, "isUTC", {
            get: function () {
                return !this.tzid || "UTC" === this.tzid.toUpperCase();
            },
            enumerable: !1,
            configurable: !0,
        }),
        (e.prototype.toString = function () {
            var e = z(this.date.getTime(), this.isUTC);
            return this.isUTC ? ":".concat(e) : ";TZID=".concat(this.tzid, ":").concat(e);
        }),
        (e.prototype.getTime = function () {
            return this.date.getTime();
        }),
        (e.prototype.rezonedDate = function () {
            return this.isUTC ? this.date : Y(this.date, this.tzid);
        }),
        e
    );
})();
function es(e) {
    for (var t = [], n = "", r = Object.keys(e), a = Object.keys(eD), o = 0; o < r.length; o++)
        if ("tzid" !== r[o] && b(a, r[o])) {
            var s,
                f,
                d = r[o].toUpperCase(),
                h = e[r[o]],
                p = "";
            if (!(!u(h) || (c(h) && !h.length))) {
                switch (d) {
                    case "FREQ":
                        p = eN.FREQUENCIES[e.freq];
                        break;
                    case "WKST":
                        p = l(h) ? new i(h).toString() : h.toString();
                        break;
                    case "BYWEEKDAY":
                        ((d = "BYDAY"),
                            (p = (c(h) ? h : [h])
                                .map(function (e) {
                                    return e instanceof i ? e : c(e) ? new i(e[0], e[1]) : new i(e);
                                })
                                .toString()));
                        break;
                    case "DTSTART":
                        ((s = h), (f = e.tzid), (n = s ? "DTSTART" + new el(new Date(s), f).toString() : ""));
                        break;
                    case "UNTIL":
                        p = z(h, !e.tzid);
                        break;
                    default:
                        if (c(h)) {
                            for (var y = [], m = 0; m < h.length; m++) y[m] = String(h[m]);
                            p = y.toString();
                        } else p = String(h);
                }
                p && t.push([d, p]);
            }
        }
    var v = t
            .map(function (e) {
                var t = e[0],
                    n = e[1];
                return "".concat(t, "=").concat(n.toString());
            })
            .join(";"),
        g = "";
    return (
        "" !== v && (g = "RRULE:".concat(v)),
        [n, g]
            .filter(function (e) {
                return !!e;
            })
            .join("\n")
    );
}
var ec = (function () {
        function e() {
            ((this.all = !1), (this.before = []), (this.after = []), (this.between = []));
        }
        return (
            (e.prototype._cacheAdd = function (e, t, n) {
                (t && (t = t instanceof Date ? j(t) : N(t)),
                    "all" === e ? (this.all = t) : ((n._value = t), this[e].push(n)));
            }),
            (e.prototype._cacheGet = function (e, t) {
                var n = !1,
                    r = t ? Object.keys(t) : [],
                    a = this[e];
                if ("all" === e) n = this.all;
                else if (c(a))
                    for (var o = 0; o < a.length; o++) {
                        var i = a[o];
                        if (
                            !(
                                r.length &&
                                (function (e) {
                                    for (var n = 0; n < r.length; n++) {
                                        var a = r[n];
                                        if (
                                            !(function (e, t) {
                                                return Array.isArray(e)
                                                    ? !!Array.isArray(t) &&
                                                          e.length === t.length &&
                                                          e.every(function (e, n) {
                                                              return e.getTime() === t[n].getTime();
                                                          })
                                                    : e instanceof Date
                                                      ? t instanceof Date && e.getTime() === t.getTime()
                                                      : e === t;
                                            })(t[a], e[a])
                                        )
                                            return !0;
                                    }
                                    return !1;
                                })(i)
                            )
                        ) {
                            n = i._value;
                            break;
                        }
                    }
                if (!n && this.all) {
                    for (var u = new F(e, t), o = 0; o < this.all.length && u.accept(this.all[o]); o++);
                    ((n = u.getValue()), this._cacheAdd(e, n, t));
                }
                return c(n) ? N(n) : n instanceof Date ? j(n) : n;
            }),
            e
        );
    })(),
    ef = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)(
                                            (0, W.fX)(
                                                (0, W.fX)((0, W.fX)([], d(1, 31), !0), d(2, 28), !0),
                                                d(3, 31),
                                                !0,
                                            ),
                                            d(4, 30),
                                            !0,
                                        ),
                                        d(5, 31),
                                        !0,
                                    ),
                                    d(6, 30),
                                    !0,
                                ),
                                d(7, 31),
                                !0,
                            ),
                            d(8, 31),
                            !0,
                        ),
                        d(9, 30),
                        !0,
                    ),
                    d(10, 31),
                    !0,
                ),
                d(11, 30),
                !0,
            ),
            d(12, 31),
            !0,
        ),
        d(1, 7),
        !0,
    ),
    ed = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)(
                                            (0, W.fX)(
                                                (0, W.fX)((0, W.fX)([], d(1, 31), !0), d(2, 29), !0),
                                                d(3, 31),
                                                !0,
                                            ),
                                            d(4, 30),
                                            !0,
                                        ),
                                        d(5, 31),
                                        !0,
                                    ),
                                    d(6, 30),
                                    !0,
                                ),
                                d(7, 31),
                                !0,
                            ),
                            d(8, 31),
                            !0,
                        ),
                        d(9, 30),
                        !0,
                    ),
                    d(10, 31),
                    !0,
                ),
                d(11, 30),
                !0,
            ),
            d(12, 31),
            !0,
        ),
        d(1, 7),
        !0,
    ),
    eh = f(1, 29),
    ep = f(1, 30),
    ey = f(1, 31),
    em = f(1, 32),
    ev = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)((0, W.fX)((0, W.fX)((0, W.fX)([], em, !0), ep, !0), em, !0), ey, !0),
                                        em,
                                        !0,
                                    ),
                                    ey,
                                    !0,
                                ),
                                em,
                                !0,
                            ),
                            em,
                            !0,
                        ),
                        ey,
                        !0,
                    ),
                    em,
                    !0,
                ),
                ey,
                !0,
            ),
            em,
            !0,
        ),
        em.slice(0, 7),
        !0,
    ),
    eg = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)((0, W.fX)((0, W.fX)((0, W.fX)([], em, !0), eh, !0), em, !0), ey, !0),
                                        em,
                                        !0,
                                    ),
                                    ey,
                                    !0,
                                ),
                                em,
                                !0,
                            ),
                            em,
                            !0,
                        ),
                        ey,
                        !0,
                    ),
                    em,
                    !0,
                ),
                ey,
                !0,
            ),
            em,
            !0,
        ),
        em.slice(0, 7),
        !0,
    ),
    eb = f(-28, 0),
    ew = f(-29, 0),
    e_ = f(-30, 0),
    ek = f(-31, 0),
    ex = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)((0, W.fX)((0, W.fX)((0, W.fX)([], ek, !0), ew, !0), ek, !0), e_, !0),
                                        ek,
                                        !0,
                                    ),
                                    e_,
                                    !0,
                                ),
                                ek,
                                !0,
                            ),
                            ek,
                            !0,
                        ),
                        e_,
                        !0,
                    ),
                    ek,
                    !0,
                ),
                e_,
                !0,
            ),
            ek,
            !0,
        ),
        ek.slice(0, 7),
        !0,
    ),
    eS = (0, W.fX)(
        (0, W.fX)(
            (0, W.fX)(
                (0, W.fX)(
                    (0, W.fX)(
                        (0, W.fX)(
                            (0, W.fX)(
                                (0, W.fX)(
                                    (0, W.fX)(
                                        (0, W.fX)((0, W.fX)((0, W.fX)((0, W.fX)([], ek, !0), eb, !0), ek, !0), e_, !0),
                                        ek,
                                        !0,
                                    ),
                                    e_,
                                    !0,
                                ),
                                ek,
                                !0,
                            ),
                            ek,
                            !0,
                        ),
                        e_,
                        !0,
                    ),
                    ek,
                    !0,
                ),
                e_,
                !0,
            ),
            ek,
            !0,
        ),
        ek.slice(0, 7),
        !0,
    ),
    eO = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335, 366],
    eE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365],
    eT = (function () {
        for (var e = [], t = 0; t < 55; t++) e = e.concat(f(7));
        return e;
    })(),
    eC = (function () {
        function e(e) {
            this.options = e;
        }
        return (
            (e.prototype.rebuild = function (e, t) {
                var n,
                    r,
                    a,
                    o,
                    i,
                    l,
                    s,
                    c,
                    f,
                    h,
                    p = this.options;
                if (
                    (e !== this.lastyear &&
                        (this.yearinfo = (function (e, t) {
                            var n,
                                r,
                                a,
                                o,
                                i,
                                u = w(e, 1, 1),
                                l = S(e) ? 366 : 365,
                                s = S(e + 1) ? 366 : 365,
                                c = C(u),
                                f = M(u),
                                h = (0, W.Cl)(
                                    (0, W.Cl)(
                                        { yearlen: l, nextyearlen: s, yearordinal: c, yearweekday: f },
                                        ((r = S((n = e)) ? 366 : 365),
                                        (a = M(w(n, 1, 1))),
                                        365 === r
                                            ? {
                                                  mmask: ef,
                                                  mdaymask: eg,
                                                  nmdaymask: eS,
                                                  wdaymask: eT.slice(a),
                                                  mrange: eE,
                                              }
                                            : {
                                                  mmask: ed,
                                                  mdaymask: ev,
                                                  nmdaymask: ex,
                                                  wdaymask: eT.slice(a),
                                                  mrange: eO,
                                              }),
                                    ),
                                    { wnomask: null },
                                );
                            if (v(t.byweekno)) return h;
                            h.wnomask = d(0, l + 7);
                            var p = (o = y(7 - f + t.wkst, 7));
                            p >= 4 ? ((p = 0), (i = h.yearlen + y(f - t.wkst, 7))) : (i = l - p);
                            for (
                                var m = Math.floor(Math.floor(i / 7) + y(i, 7) / 4), g = 0;
                                g < t.byweekno.length;
                                g++
                            ) {
                                var _ = t.byweekno[g];
                                if ((_ < 0 && (_ += m + 1), _ > 0 && _ <= m)) {
                                    var k = void 0;
                                    _ > 1 ? ((k = p + (_ - 1) * 7), p !== o && (k -= 7 - o)) : (k = p);
                                    for (var x = 0; x < 7 && ((h.wnomask[k] = 1), k++, h.wdaymask[k] !== t.wkst); x++);
                                }
                            }
                            if (b(t.byweekno, 1)) {
                                var k = p + 7 * m;
                                if ((p !== o && (k -= 7 - o), k < l))
                                    for (
                                        var g = 0;
                                        g < 7 && ((h.wnomask[k] = 1), (k += 1), h.wdaymask[k] !== t.wkst);
                                        g++
                                    );
                            }
                            if (p) {
                                var O = void 0;
                                if (b(t.byweekno, -1)) O = -1;
                                else {
                                    var E = M(w(e - 1, 1, 1)),
                                        T = y(7 - E.valueOf() + t.wkst, 7),
                                        R = S(e - 1) ? 366 : 365,
                                        A = void 0;
                                    (T >= 4 ? ((T = 0), (A = R + y(E - t.wkst, 7))) : (A = l - p),
                                        (O = Math.floor(52 + y(A, 7) / 4)));
                                }
                                if (b(t.byweekno, O)) for (var k = 0; k < p; k++) h.wnomask[k] = 1;
                            }
                            return h;
                        })(e, p)),
                    g(p.bynweekday) && (t !== this.lastmonth || e !== this.lastyear))
                ) {
                    var m = this.yearinfo,
                        _ = m.yearlen,
                        k = m.mrange,
                        x = m.wdaymask;
                    this.monthinfo = (function (e, t, n, r, a, o) {
                        var i = { lastyear: e, lastmonth: t, nwdaymask: [] },
                            u = [];
                        if (o.freq === eN.YEARLY)
                            if (v(o.bymonth)) u = [[0, n]];
                            else
                                for (var l = 0; l < o.bymonth.length; l++)
                                    ((t = o.bymonth[l]), u.push(r.slice(t - 1, t + 1)));
                        else o.freq === eN.MONTHLY && (u = [r.slice(t - 1, t + 1)]);
                        if (v(u)) return i;
                        i.nwdaymask = d(0, n);
                        for (var l = 0; l < u.length; l++)
                            for (var s = u[l], c = s[0], f = s[1] - 1, h = 0; h < o.bynweekday.length; h++) {
                                var p = void 0,
                                    m = o.bynweekday[h],
                                    g = m[0],
                                    b = m[1];
                                (b < 0
                                    ? ((p = f + (b + 1) * 7), (p -= y(a[p] - g, 7)))
                                    : ((p = c + (b - 1) * 7), (p += y(7 - a[p] + g, 7))),
                                    c <= p && p <= f && (i.nwdaymask[p] = 1));
                            }
                        return i;
                    })(e, t, _, k, x, p);
                }
                u(p.byeaster) &&
                    (this.eastermask =
                        (void 0 === (n = p.byeaster) && (n = 0),
                        (r = e % 19),
                        (a = Math.floor(e / 100)),
                        (o = e % 100),
                        (i = Math.floor(a / 4)),
                        (l = Math.floor((a + 8) / 25)),
                        (s = Math.floor((a - l + 1) / 3)),
                        (c = Math.floor(19 * r + a - i - s + 15) % 30),
                        (f = Math.floor(32 + (a % 4) * 2 + 2 * Math.floor(o / 4) - c - (o % 4)) % 7),
                        (h = Math.floor((r + 11 * c + 22 * f) / 451)),
                        [
                            Math.ceil(
                                (Date.UTC(
                                    e,
                                    Math.floor((c + f - 7 * h + 114) / 31) - 1,
                                    ((c + f - 7 * h + 114) % 31) + 1 + n,
                                ) -
                                    Date.UTC(e, 0, 1)) /
                                    864e5,
                            ),
                        ]));
            }),
            Object.defineProperty(e.prototype, "lastyear", {
                get: function () {
                    return this.monthinfo ? this.monthinfo.lastyear : null;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "lastmonth", {
                get: function () {
                    return this.monthinfo ? this.monthinfo.lastmonth : null;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "yearlen", {
                get: function () {
                    return this.yearinfo.yearlen;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "yearordinal", {
                get: function () {
                    return this.yearinfo.yearordinal;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "mrange", {
                get: function () {
                    return this.yearinfo.mrange;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "wdaymask", {
                get: function () {
                    return this.yearinfo.wdaymask;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "mmask", {
                get: function () {
                    return this.yearinfo.mmask;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "wnomask", {
                get: function () {
                    return this.yearinfo.wnomask;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "nwdaymask", {
                get: function () {
                    return this.monthinfo ? this.monthinfo.nwdaymask : [];
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "nextyearlen", {
                get: function () {
                    return this.yearinfo.nextyearlen;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "mdaymask", {
                get: function () {
                    return this.yearinfo.mdaymask;
                },
                enumerable: !1,
                configurable: !0,
            }),
            Object.defineProperty(e.prototype, "nmdaymask", {
                get: function () {
                    return this.yearinfo.nmdaymask;
                },
                enumerable: !1,
                configurable: !0,
            }),
            (e.prototype.ydayset = function () {
                return [f(this.yearlen), 0, this.yearlen];
            }),
            (e.prototype.mdayset = function (e, t) {
                for (var n = this.mrange[t - 1], r = this.mrange[t], a = d(null, this.yearlen), o = n; o < r; o++)
                    a[o] = o;
                return [a, n, r];
            }),
            (e.prototype.wdayset = function (e, t, n) {
                for (
                    var r = d(null, this.yearlen + 7), a = C(w(e, t, n)) - this.yearordinal, o = a, i = 0;
                    i < 7 && ((r[a] = a), ++a, this.wdaymask[a] !== this.options.wkst);
                    i++
                );
                return [r, o, a];
            }),
            (e.prototype.ddayset = function (e, t, n) {
                var r = d(null, this.yearlen),
                    a = C(w(e, t, n)) - this.yearordinal;
                return ((r[a] = a), [r, a, a + 1]);
            }),
            (e.prototype.htimeset = function (e, t, n, r) {
                var a = this,
                    o = [];
                return (
                    this.options.byminute.forEach(function (t) {
                        o = o.concat(a.mtimeset(e, t, n, r));
                    }),
                    L(o),
                    o
                );
            }),
            (e.prototype.mtimeset = function (e, t, n, r) {
                var a = this.options.bysecond.map(function (n) {
                    return new ee(e, t, n, r);
                });
                return (L(a), a);
            }),
            (e.prototype.stimeset = function (e, t, n, r) {
                return [new ee(e, t, n, r)];
            }),
            (e.prototype.getdayset = function (e) {
                switch (e) {
                    case a.YEARLY:
                        return this.ydayset.bind(this);
                    case a.MONTHLY:
                        return this.mdayset.bind(this);
                    case a.WEEKLY:
                        return this.wdayset.bind(this);
                    case a.DAILY:
                    default:
                        return this.ddayset.bind(this);
                }
            }),
            (e.prototype.gettimeset = function (e) {
                switch (e) {
                    case a.HOURLY:
                        return this.htimeset.bind(this);
                    case a.MINUTELY:
                        return this.mtimeset.bind(this);
                    case a.SECONDLY:
                        return this.stimeset.bind(this);
                }
            }),
            e
        );
    })();
function eR(e, t) {
    var n = t.dtstart,
        r = t.freq,
        a = t.interval,
        o = t.until,
        i = t.bysetpos,
        l = t.count;
    if (0 === l || 0 === a) return eM(e);
    var s = et.fromDate(n),
        c = new eC(t);
    c.rebuild(s.year, s.month);
    for (
        var f = (function (e, t, n) {
            var r = n.freq,
                a = n.byhour,
                o = n.byminute,
                i = n.bysecond;
            if (Q(r)) {
                var u = n.dtstart.getTime() % 1e3;
                if (!Q(n.freq)) return [];
                var l = [];
                return (
                    n.byhour.forEach(function (e) {
                        n.byminute.forEach(function (t) {
                            n.bysecond.forEach(function (n) {
                                l.push(new ee(e, t, n, u));
                            });
                        });
                    }),
                    l
                );
            }
            return (r >= eN.HOURLY && g(a) && !b(a, t.hour)) ||
                (r >= eN.MINUTELY && g(o) && !b(o, t.minute)) ||
                (r >= eN.SECONDLY && g(i) && !b(i, t.second))
                ? []
                : e.gettimeset(r)(t.hour, t.minute, t.second, t.millisecond);
        })(c, s, t);
        ;
    ) {
        var d = c.getdayset(r)(s.year, s.month, s.day),
            h = d[0],
            p = d[1],
            m = d[2],
            v = (function (e, t, n, r, a) {
                for (var o = !1, i = t; i < n; i++) {
                    var u = e[i];
                    (o = (function (e, t, n) {
                        var r = n.bymonth,
                            a = n.byweekno,
                            o = n.byweekday,
                            i = n.byeaster,
                            u = n.bymonthday,
                            l = n.bynmonthday,
                            s = n.byyearday;
                        return (
                            (g(r) && !b(r, e.mmask[t])) ||
                            (g(a) && !e.wnomask[t]) ||
                            (g(o) && !b(o, e.wdaymask[t])) ||
                            (g(e.nwdaymask) && !e.nwdaymask[t]) ||
                            (null !== i && !b(e.eastermask, t)) ||
                            ((g(u) || g(l)) && !b(u, e.mdaymask[t]) && !b(l, e.nmdaymask[t])) ||
                            (g(s) &&
                                ((t < e.yearlen && !b(s, t + 1) && !b(s, -e.yearlen + t)) ||
                                    (t >= e.yearlen &&
                                        !b(s, t + 1 - e.yearlen) &&
                                        !b(s, -e.nextyearlen + t - e.yearlen))))
                        );
                    })(r, u, a)) && (e[u] = null);
                }
                return o;
            })(h, p, m, c, t);
        if (g(i))
            for (
                var w = (function (e, t, n, r, a, o) {
                        for (var i = [], l = 0; l < e.length; l++) {
                            var s = void 0,
                                c = void 0,
                                f = e[l];
                            f < 0
                                ? ((s = Math.floor(f / t.length)), (c = y(f, t.length)))
                                : ((s = Math.floor((f - 1) / t.length)), (c = y(f - 1, t.length)));
                            for (var d = [], h = n; h < r; h++) {
                                var p = o[h];
                                u(p) && d.push(p);
                            }
                            var m = void 0;
                            m = s < 0 ? d.slice(s)[0] : d[s];
                            var v = t[c],
                                g = D(R(a.yearordinal + m), v);
                            b(i, g) || i.push(g);
                        }
                        return (L(i), i);
                    })(i, f, p, m, c, h),
                    _ = 0;
                _ < w.length;
                _++
            ) {
                var k = w[_];
                if (o && k > o) return eM(e);
                if (k >= n) {
                    var x = eA(k, t);
                    if (!e.accept(x) || (l && !--l)) return eM(e);
                }
            }
        else
            for (var _ = p; _ < m; _++) {
                var S = h[_];
                if (u(S))
                    for (var O = R(c.yearordinal + S), E = 0; E < f.length; E++) {
                        var k = D(O, f[E]);
                        if (o && k > o) return eM(e);
                        if (k >= n) {
                            var x = eA(k, t);
                            if (!e.accept(x) || (l && !--l)) return eM(e);
                        }
                    }
            }
        if (0 === t.interval || (s.add(t, v), s.year > 9999)) return eM(e);
        (Q(r) || (f = c.gettimeset(r)(s.hour, s.minute, s.second, 0)), c.rebuild(s.year, s.month));
    }
}
function eA(e, t) {
    return new el(e, t.tzid).rezonedDate();
}
function eM(e) {
    return e.getValue();
}
var eP = { MO: new i(0), TU: new i(1), WE: new i(2), TH: new i(3), FR: new i(4), SA: new i(5), SU: new i(6) },
    eD = {
        freq: a.YEARLY,
        dtstart: null,
        interval: 1,
        wkst: eP.MO,
        count: null,
        until: null,
        tzid: null,
        bysetpos: null,
        bymonth: null,
        bymonthday: null,
        bynmonthday: null,
        byyearday: null,
        byweekno: null,
        byweekday: null,
        bynweekday: null,
        byhour: null,
        byminute: null,
        bysecond: null,
        byeaster: null,
    },
    ej = Object.keys(eD),
    eN = (function () {
        function e(e, t) {
            (void 0 === e && (e = {}),
                void 0 === t && (t = !1),
                (this._cache = t ? null : new ec()),
                (this.origOptions = en(e)));
            var n = (function (e) {
                var t = (0, W.Cl)((0, W.Cl)({}, eD), en(e));
                if ((u(t.byeaster) && (t.freq = eN.YEARLY), !(u(t.freq) && eN.FREQUENCIES[t.freq])))
                    throw Error("Invalid frequency: ".concat(t.freq, " ").concat(e.freq));
                if (
                    (t.dtstart || (t.dtstart = new Date(new Date().setMilliseconds(0))),
                    u(t.wkst) ? l(t.wkst) || (t.wkst = t.wkst.weekday) : (t.wkst = eN.MO.weekday),
                    u(t.bysetpos))
                ) {
                    l(t.bysetpos) && (t.bysetpos = [t.bysetpos]);
                    for (var n = 0; n < t.bysetpos.length; n++) {
                        var r = t.bysetpos[n];
                        if (0 === r || !(r >= -366 && r <= 366))
                            throw Error("bysetpos must be between 1 and 366, or between -366 and -1");
                    }
                }
                if (
                    !(
                        t.byweekno ||
                        g(t.byweekno) ||
                        g(t.byyearday) ||
                        t.bymonthday ||
                        g(t.bymonthday) ||
                        u(t.byweekday) ||
                        u(t.byeaster)
                    )
                )
                    switch (t.freq) {
                        case eN.YEARLY:
                            (t.bymonth || (t.bymonth = t.dtstart.getUTCMonth() + 1),
                                (t.bymonthday = t.dtstart.getUTCDate()));
                            break;
                        case eN.MONTHLY:
                            t.bymonthday = t.dtstart.getUTCDate();
                            break;
                        case eN.WEEKLY:
                            t.byweekday = [M(t.dtstart)];
                    }
                if (
                    (u(t.bymonth) && !c(t.bymonth) && (t.bymonth = [t.bymonth]),
                    u(t.byyearday) && !c(t.byyearday) && l(t.byyearday) && (t.byyearday = [t.byyearday]),
                    u(t.bymonthday))
                )
                    if (c(t.bymonthday)) {
                        for (var a = [], o = [], n = 0; n < t.bymonthday.length; n++) {
                            var r = t.bymonthday[n];
                            r > 0 ? a.push(r) : r < 0 && o.push(r);
                        }
                        ((t.bymonthday = a), (t.bynmonthday = o));
                    } else
                        t.bymonthday < 0
                            ? ((t.bynmonthday = [t.bymonthday]), (t.bymonthday = []))
                            : ((t.bynmonthday = []), (t.bymonthday = [t.bymonthday]));
                else ((t.bymonthday = []), (t.bynmonthday = []));
                if ((u(t.byweekno) && !c(t.byweekno) && (t.byweekno = [t.byweekno]), u(t.byweekday)))
                    if (l(t.byweekday)) ((t.byweekday = [t.byweekday]), (t.bynweekday = null));
                    else if (s(t.byweekday)) ((t.byweekday = [i.fromStr(t.byweekday).weekday]), (t.bynweekday = null));
                    else if (t.byweekday instanceof i)
                        !t.byweekday.n || t.freq > eN.MONTHLY
                            ? ((t.byweekday = [t.byweekday.weekday]), (t.bynweekday = null))
                            : ((t.bynweekday = [[t.byweekday.weekday, t.byweekday.n]]), (t.byweekday = null));
                    else {
                        for (var f = [], d = [], n = 0; n < t.byweekday.length; n++) {
                            var h = t.byweekday[n];
                            if (l(h)) {
                                f.push(h);
                                continue;
                            }
                            if (s(h)) {
                                f.push(i.fromStr(h).weekday);
                                continue;
                            }
                            !h.n || t.freq > eN.MONTHLY ? f.push(h.weekday) : d.push([h.weekday, h.n]);
                        }
                        ((t.byweekday = g(f) ? f : null), (t.bynweekday = g(d) ? d : null));
                    }
                else t.bynweekday = null;
                return (
                    u(t.byhour)
                        ? l(t.byhour) && (t.byhour = [t.byhour])
                        : (t.byhour = t.freq < eN.HOURLY ? [t.dtstart.getUTCHours()] : null),
                    u(t.byminute)
                        ? l(t.byminute) && (t.byminute = [t.byminute])
                        : (t.byminute = t.freq < eN.MINUTELY ? [t.dtstart.getUTCMinutes()] : null),
                    u(t.bysecond)
                        ? l(t.bysecond) && (t.bysecond = [t.bysecond])
                        : (t.bysecond = t.freq < eN.SECONDLY ? [t.dtstart.getUTCSeconds()] : null),
                    { parsedOptions: t }
                );
            })(e).parsedOptions;
            this.options = n;
        }
        return (
            (e.parseText = function (e, t) {
                return X(e, t);
            }),
            (e.fromText = function (e, t) {
                var n;
                return (void 0 === (n = t) && (n = H), new eN(X(e, n) || void 0));
            }),
            (e.fromString = function (t) {
                return new e(e.parseString(t) || void 0);
            }),
            (e.prototype._iter = function (e) {
                return eR(e, this.options);
            }),
            (e.prototype._cacheGet = function (e, t) {
                return !!this._cache && this._cache._cacheGet(e, t);
            }),
            (e.prototype._cacheAdd = function (e, t, n) {
                if (this._cache) return this._cache._cacheAdd(e, t, n);
            }),
            (e.prototype.all = function (e) {
                if (e) return this._iter(new B("all", {}, e));
                var t = this._cacheGet("all");
                return (!1 === t && ((t = this._iter(new F("all", {}))), this._cacheAdd("all", t)), t);
            }),
            (e.prototype.between = function (e, t, n, r) {
                if ((void 0 === n && (n = !1), !E(e) || !E(t))) throw Error("Invalid date passed in to RRule.between");
                var a = { before: t, after: e, inc: n };
                if (r) return this._iter(new B("between", a, r));
                var o = this._cacheGet("between", a);
                return (!1 === o && ((o = this._iter(new F("between", a))), this._cacheAdd("between", o, a)), o);
            }),
            (e.prototype.before = function (e, t) {
                if ((void 0 === t && (t = !1), !E(e))) throw Error("Invalid date passed in to RRule.before");
                var n = { dt: e, inc: t },
                    r = this._cacheGet("before", n);
                return (!1 === r && ((r = this._iter(new F("before", n))), this._cacheAdd("before", r, n)), r);
            }),
            (e.prototype.after = function (e, t) {
                if ((void 0 === t && (t = !1), !E(e))) throw Error("Invalid date passed in to RRule.after");
                var n = { dt: e, inc: t },
                    r = this._cacheGet("after", n);
                return (!1 === r && ((r = this._iter(new F("after", n))), this._cacheAdd("after", r, n)), r);
            }),
            (e.prototype.count = function () {
                return this.all().length;
            }),
            (e.prototype.toString = function () {
                return es(this.origOptions);
            }),
            (e.prototype.toText = function (e, t, n) {
                return new V(this, e, t, n).toString();
            }),
            (e.prototype.isFullyConvertibleToText = function () {
                return J(this);
            }),
            (e.prototype.clone = function () {
                return new e(this.origOptions);
            }),
            (e.FREQUENCIES = ["YEARLY", "MONTHLY", "WEEKLY", "DAILY", "HOURLY", "MINUTELY", "SECONDLY"]),
            (e.YEARLY = a.YEARLY),
            (e.MONTHLY = a.MONTHLY),
            (e.WEEKLY = a.WEEKLY),
            (e.DAILY = a.DAILY),
            (e.HOURLY = a.HOURLY),
            (e.MINUTELY = a.MINUTELY),
            (e.SECONDLY = a.SECONDLY),
            (e.MO = eP.MO),
            (e.TU = eP.TU),
            (e.WE = eP.WE),
            (e.TH = eP.TH),
            (e.FR = eP.FR),
            (e.SA = eP.SA),
            (e.SU = eP.SU),
            (e.parseString = er),
            (e.optionsToString = es),
            e
        );
    })(),
    eL = { dtstart: null, cache: !1, unfold: !1, forceset: !1, compatible: !1, tzid: null };
function ez(e, t) {
    return (
        void 0 === t && (t = {}),
        (function (e, t) {
            var n,
                r,
                a,
                o,
                i,
                u,
                l,
                s =
                    ((n = []),
                    (r = []),
                    (a = []),
                    (o = []),
                    (u = (i = ea(e)).dtstart),
                    (l = i.tzid),
                    (function (e, t) {
                        if ((void 0 === t && (t = !1), !(e = e && e.trim()))) throw Error("Invalid empty string");
                        if (!t) return e.split(/\s/);
                        for (var n = e.split("\n"), r = 0; r < n.length;) {
                            var a = (n[r] = n[r].replace(/\s+$/g, ""));
                            a
                                ? r > 0 && " " === a[0]
                                    ? ((n[r - 1] += a.slice(1)), n.splice(r, 1))
                                    : (r += 1)
                                : n.splice(r, 1);
                        }
                        return n;
                    })(e, t.unfold).forEach(function (e) {
                        if (e) {
                            var t,
                                i = (function (e) {
                                    var t = (function (e) {
                                            if (-1 === e.indexOf(":")) return { name: "RRULE", value: e };
                                            var t = p(e, ":", 1);
                                            return { name: t[0], value: t[1] };
                                        })(e),
                                        n = t.name,
                                        r = t.value,
                                        a = n.split(";");
                                    if (!a) throw Error("empty property name");
                                    return { name: a[0].toUpperCase(), parms: a.slice(1), value: r };
                                })(e),
                                u = i.name,
                                s = i.parms,
                                c = i.value;
                            switch (u.toUpperCase()) {
                                case "RRULE":
                                    if (s.length) throw Error("unsupported RRULE parm: ".concat(s.join(",")));
                                    n.push(er(e));
                                    break;
                                case "RDATE":
                                    var f = (null != (t = /RDATE(?:;TZID=([^:=]+))?/i.exec(e)) ? t : [])[1];
                                    (f && !l && (l = f), (r = r.concat(eI(c, s))));
                                    break;
                                case "EXRULE":
                                    if (s.length) throw Error("unsupported EXRULE parm: ".concat(s.join(",")));
                                    a.push(er(c));
                                    break;
                                case "EXDATE":
                                    o = o.concat(eI(c, s));
                                    break;
                                case "DTSTART":
                                    break;
                                default:
                                    throw Error("unsupported property: " + u);
                            }
                        }
                    }),
                    { dtstart: u, tzid: l, rrulevals: n, rdatevals: r, exrulevals: a, exdatevals: o }),
                c = s.rrulevals,
                f = s.rdatevals,
                d = s.exrulevals,
                h = s.exdatevals,
                y = s.dtstart,
                m = s.tzid,
                v = !1 === t.cache;
            if (
                (t.compatible && ((t.forceset = !0), (t.unfold = !0)),
                t.forceset || c.length > 1 || f.length || d.length || h.length)
            ) {
                var g = new eF(v);
                return (
                    g.dtstart(y),
                    g.tzid(m || void 0),
                    c.forEach(function (e) {
                        g.rrule(new eN(eU(e, y, m), v));
                    }),
                    f.forEach(function (e) {
                        g.rdate(e);
                    }),
                    d.forEach(function (e) {
                        g.exrule(new eN(eU(e, y, m), v));
                    }),
                    h.forEach(function (e) {
                        g.exdate(e);
                    }),
                    t.compatible && t.dtstart && g.rdate(y),
                    g
                );
            }
            var b = c[0] || {};
            return new eN(eU(b, b.dtstart || t.dtstart || y, b.tzid || t.tzid || m), v);
        })(
            e,
            (function (e) {
                var t = [],
                    n = Object.keys(e),
                    r = Object.keys(eL);
                if (
                    (n.forEach(function (e) {
                        b(r, e) || t.push(e);
                    }),
                    t.length)
                )
                    throw Error("Invalid options: " + t.join(", "));
                return (0, W.Cl)((0, W.Cl)({}, eL), e);
            })(t),
        )
    );
}
function eU(e, t, n) {
    return (0, W.Cl)((0, W.Cl)({}, e), { dtstart: t, tzid: n });
}
function eI(e, t) {
    return (
        t.forEach(function (e) {
            if (!/(VALUE=DATE(-TIME)?)|(TZID=)/.test(e)) throw Error("unsupported RDATE/EXDATE parm: " + e);
        }),
        e.split(",").map(function (e) {
            return U(e);
        })
    );
}
function eY(e) {
    var t = this;
    return function (n) {
        if ((void 0 !== n && (t["_".concat(e)] = n), void 0 !== t["_".concat(e)])) return t["_".concat(e)];
        for (var r = 0; r < t._rrule.length; r++) {
            var a = t._rrule[r].origOptions[e];
            if (a) return a;
        }
    };
}
var eF = (function (e) {
    function t(t) {
        void 0 === t && (t = !1);
        var n = e.call(this, {}, t) || this;
        return (
            (n.dtstart = eY.apply(n, ["dtstart"])),
            (n.tzid = eY.apply(n, ["tzid"])),
            (n._rrule = []),
            (n._rdate = []),
            (n._exrule = []),
            (n._exdate = []),
            n
        );
    }
    return (
        (0, W.C6)(t, e),
        (t.prototype._iter = function (e) {
            return (function (e, t, n, r, a, o) {
                var i = {},
                    u = e.accept;
                function l(e, t) {
                    n.forEach(function (n) {
                        n.between(e, t, !0).forEach(function (e) {
                            i[Number(e)] = !0;
                        });
                    });
                }
                (a.forEach(function (e) {
                    i[Number(new el(e, o).rezonedDate())] = !0;
                }),
                    (e.accept = function (e) {
                        var t = Number(e);
                        return isNaN(t)
                            ? u.call(this, e)
                            : !!i[t] || (l(new Date(t - 1), new Date(t + 1)), !!i[t]) || ((i[t] = !0), u.call(this, e));
                    }),
                    "between" === e.method &&
                        (l(e.args.after, e.args.before),
                        (e.accept = function (e) {
                            var t = Number(e);
                            return !!i[t] || ((i[t] = !0), u.call(this, e));
                        })));
                for (var s = 0; s < r.length; s++) {
                    var c = new el(r[s], o).rezonedDate();
                    if (!e.accept(new Date(c.getTime()))) break;
                }
                t.forEach(function (t) {
                    eR(e, t.options);
                });
                var f = e._result;
                switch ((L(f), e.method)) {
                    case "all":
                    case "between":
                        return f;
                    case "before":
                        return (f.length && f[f.length - 1]) || null;
                    default:
                        return (f.length && f[0]) || null;
                }
            })(e, this._rrule, this._exrule, this._rdate, this._exdate, this.tzid());
        }),
        (t.prototype.rrule = function (e) {
            eW(e, this._rrule);
        }),
        (t.prototype.exrule = function (e) {
            eW(e, this._exrule);
        }),
        (t.prototype.rdate = function (e) {
            eB(e, this._rdate);
        }),
        (t.prototype.exdate = function (e) {
            eB(e, this._exdate);
        }),
        (t.prototype.rrules = function () {
            return this._rrule.map(function (e) {
                return ez(e.toString());
            });
        }),
        (t.prototype.exrules = function () {
            return this._exrule.map(function (e) {
                return ez(e.toString());
            });
        }),
        (t.prototype.rdates = function () {
            return this._rdate.map(function (e) {
                return new Date(e.getTime());
            });
        }),
        (t.prototype.exdates = function () {
            return this._exdate.map(function (e) {
                return new Date(e.getTime());
            });
        }),
        (t.prototype.valueOf = function () {
            var e = [];
            return (
                !this._rrule.length && this._dtstart && (e = e.concat(es({ dtstart: this._dtstart }))),
                this._rrule.forEach(function (t) {
                    e = e.concat(t.toString().split("\n"));
                }),
                this._exrule.forEach(function (t) {
                    e = e.concat(
                        t
                            .toString()
                            .split("\n")
                            .map(function (e) {
                                return e.replace(/^RRULE:/, "EXRULE:");
                            })
                            .filter(function (e) {
                                return !/^DTSTART/.test(e);
                            }),
                    );
                }),
                this._rdate.length && e.push(eH("RDATE", this._rdate, this.tzid())),
                this._exdate.length && e.push(eH("EXDATE", this._exdate, this.tzid())),
                e
            );
        }),
        (t.prototype.toString = function () {
            return this.valueOf().join("\n");
        }),
        (t.prototype.clone = function () {
            var e = new t(!!this._cache);
            return (
                this._rrule.forEach(function (t) {
                    return e.rrule(t.clone());
                }),
                this._exrule.forEach(function (t) {
                    return e.exrule(t.clone());
                }),
                this._rdate.forEach(function (t) {
                    return e.rdate(new Date(t.getTime()));
                }),
                this._exdate.forEach(function (t) {
                    return e.exdate(new Date(t.getTime()));
                }),
                e
            );
        }),
        t
    );
})(eN);
function eW(e, t) {
    if (!(e instanceof eN)) throw TypeError(String(e) + " is not RRule instance");
    b(t.map(String), String(e)) || t.push(e);
}
function eB(e, t) {
    if (!(e instanceof Date)) throw TypeError(String(e) + " is not Date instance");
    b(t.map(Number), Number(e)) || (t.push(e), L(t));
}
function eH(e, t, n) {
    var r = !n || "UTC" === n.toUpperCase(),
        a = r ? "".concat(e, ":") : "".concat(e, ";TZID=").concat(n, ":"),
        o = t
            .map(function (e) {
                return z(e.valueOf(), r);
            })
            .join(",");
    return "".concat(a).concat(o);
}
