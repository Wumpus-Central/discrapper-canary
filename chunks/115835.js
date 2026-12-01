t.ParsingResult = t.ParsingComponents = t.ReferenceWithTimezone = void 0;
let n = r(767130),
    i = r(180774),
    a = r(628403);
class o {
    constructor(e, t) {
        ((this.instant = null != e ? e : new Date()), (this.timezoneOffset = null != t ? t : null));
    }
    static fromDate(e) {
        return new o(e);
    }
    static fromInput(e, t) {
        var r;
        if (e instanceof Date) return o.fromDate(e);
        let n = null != (r = null == e ? void 0 : e.instant) ? r : new Date(),
            a = (0, i.toTimezoneOffset)(null == e ? void 0 : e.timezone, n, t);
        return new o(n, a);
    }
    getDateWithAdjustedTimezone() {
        let e = new Date(this.instant);
        return (
            null !== this.timezoneOffset &&
                e.setMinutes(e.getMinutes() - this.getSystemTimezoneAdjustmentMinute(this.instant)),
            e
        );
    }
    getSystemTimezoneAdjustmentMinute(e, t) {
        var r;
        (!e || 0 > e.getTime()) && (e = new Date());
        let n = -e.getTimezoneOffset(),
            i = null != (r = null != t ? t : this.timezoneOffset) ? r : n;
        return n - i;
    }
    getTimezoneOffset() {
        var e;
        return null != (e = this.timezoneOffset) ? e : -this.instant.getTimezoneOffset();
    }
}
t.ReferenceWithTimezone = o;
class s {
    constructor(e, t) {
        if (((this._tags = new Set()), (this.reference = e), (this.knownValues = {}), (this.impliedValues = {}), t))
            for (let e in t) this.knownValues[e] = t[e];
        let r = e.getDateWithAdjustedTimezone();
        (this.imply("day", r.getDate()),
            this.imply("month", r.getMonth() + 1),
            this.imply("year", r.getFullYear()),
            this.imply("hour", 12),
            this.imply("minute", 0),
            this.imply("second", 0),
            this.imply("millisecond", 0));
    }
    static createRelativeFromReference(e, t = a.EmptyDuration) {
        let r = (0, a.addDuration)(e.getDateWithAdjustedTimezone(), t),
            i = new s(e);
        return (
            i.addTag("result/relativeDate"),
            "hour" in t || "minute" in t || "second" in t || "millisecond" in t
                ? (i.addTag("result/relativeDateAndTime"),
                  (0, n.assignSimilarTime)(i, r),
                  (0, n.assignSimilarDate)(i, r),
                  i.assign("timezoneOffset", e.getTimezoneOffset()))
                : ((0, n.implySimilarTime)(i, r),
                  i.imply("timezoneOffset", e.getTimezoneOffset()),
                  "day" in t
                      ? (i.assign("day", r.getDate()),
                        i.assign("month", r.getMonth() + 1),
                        i.assign("year", r.getFullYear()),
                        i.assign("weekday", r.getDay()))
                      : "week" in t
                        ? (i.assign("day", r.getDate()),
                          i.assign("month", r.getMonth() + 1),
                          i.assign("year", r.getFullYear()),
                          i.imply("weekday", r.getDay()))
                        : (i.imply("day", r.getDate()),
                          "month" in t
                              ? (i.assign("month", r.getMonth() + 1), i.assign("year", r.getFullYear()))
                              : (i.imply("month", r.getMonth() + 1),
                                "year" in t ? i.assign("year", r.getFullYear()) : i.imply("year", r.getFullYear())))),
            i
        );
    }
    get(e) {
        return e in this.knownValues ? this.knownValues[e] : e in this.impliedValues ? this.impliedValues[e] : null;
    }
    isCertain(e) {
        return e in this.knownValues;
    }
    getCertainComponents() {
        return Object.keys(this.knownValues);
    }
    imply(e, t) {
        return (e in this.knownValues || (this.impliedValues[e] = t), this);
    }
    assign(e, t) {
        return ((this.knownValues[e] = t), delete this.impliedValues[e], this);
    }
    addDurationAsImplied(e) {
        let t = this.dateWithoutTimezoneAdjustment(),
            r = (0, a.addDuration)(t, e);
        return (
            ("day" in e || "week" in e || "month" in e || "year" in e) &&
                (this.delete(["day", "weekday", "month", "year"]),
                this.imply("day", r.getDate()),
                this.imply("weekday", r.getDay()),
                this.imply("month", r.getMonth() + 1),
                this.imply("year", r.getFullYear())),
            ("second" in e || "minute" in e || "hour" in e) &&
                (this.delete(["second", "minute", "hour"]),
                this.imply("second", r.getSeconds()),
                this.imply("minute", r.getMinutes()),
                this.imply("hour", r.getHours())),
            this
        );
    }
    delete(e) {
        for (let t of ("string" == typeof e && (e = [e]), e))
            (delete this.knownValues[t], delete this.impliedValues[t]);
    }
    clone() {
        let e = new s(this.reference);
        for (let t in ((e.knownValues = {}), (e.impliedValues = {}), this.knownValues))
            e.knownValues[t] = this.knownValues[t];
        for (let t in this.impliedValues) e.impliedValues[t] = this.impliedValues[t];
        return e;
    }
    isOnlyDate() {
        return !this.isCertain("hour") && !this.isCertain("minute") && !this.isCertain("second");
    }
    isOnlyTime() {
        return (
            !this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month") && !this.isCertain("year")
        );
    }
    isOnlyWeekdayComponent() {
        return this.isCertain("weekday") && !this.isCertain("day") && !this.isCertain("month");
    }
    isDateWithUnknownYear() {
        return this.isCertain("month") && !this.isCertain("year");
    }
    isValidDate() {
        let e = this.dateWithoutTimezoneAdjustment();
        return (
            e.getFullYear() === this.get("year") &&
            e.getMonth() === this.get("month") - 1 &&
            e.getDate() === this.get("day") &&
            (null == this.get("hour") || e.getHours() == this.get("hour")) &&
            (null == this.get("minute") || e.getMinutes() == this.get("minute"))
        );
    }
    toString() {
        return `[ParsingComponents {
            tags: ${JSON.stringify(Array.from(this._tags).sort())}, 
            knownValues: ${JSON.stringify(this.knownValues)}, 
            impliedValues: ${JSON.stringify(this.impliedValues)}}, 
            reference: ${JSON.stringify(this.reference)}]`;
    }
    date() {
        let e = this.dateWithoutTimezoneAdjustment(),
            t = this.reference.getSystemTimezoneAdjustmentMinute(e, this.get("timezoneOffset"));
        return new Date(e.getTime() + 6e4 * t);
    }
    addTag(e) {
        return (this._tags.add(e), this);
    }
    addTags(e) {
        for (let t of e) this._tags.add(t);
        return this;
    }
    tags() {
        return new Set(this._tags);
    }
    dateWithoutTimezoneAdjustment() {
        let e = new Date(
            this.get("year"),
            this.get("month") - 1,
            this.get("day"),
            this.get("hour"),
            this.get("minute"),
            this.get("second"),
            this.get("millisecond"),
        );
        return (e.setFullYear(this.get("year")), e);
    }
}
((t.ParsingComponents = s),
    (t.ParsingResult = class e {
        constructor(e, t, r, n, i) {
            ((this.reference = e),
                (this.refDate = e.instant),
                (this.index = t),
                (this.text = r),
                (this.start = n || new s(e)),
                (this.end = i));
        }
        clone() {
            let t = new e(this.reference, this.index, this.text);
            return (
                (t.start = this.start ? this.start.clone() : null), (t.end = this.end ? this.end.clone() : null), t
            );
        }
        date() {
            return this.start.date();
        }
        addTag(e) {
            return (this.start.addTag(e), this.end && this.end.addTag(e), this);
        }
        addTags(e) {
            return (this.start.addTags(e), this.end && this.end.addTags(e), this);
        }
        tags() {
            let e = new Set(this.start.tags());
            if (this.end) for (let t of this.end.tags()) e.add(t);
            return e;
        }
        toString() {
            let e = Array.from(this.tags()).sort();
            return `[ParsingResult {index: ${this.index}, text: '${this.text}', tags: ${JSON.stringify(e)} ...}]`;
        }
    }));
