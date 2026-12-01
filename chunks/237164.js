var n = r(691262),
    i = r(264048),
    a = r(698982),
    o = r(415922);
function s(e, t, r) {
    var n = "string" == typeof e ? s.__parse(e) : e;
    if (!(n && "messageFormatPattern" === n.type)) throw TypeError("A message must be provided as a String or AST.");
    ((r = this._mergeFormats(s.formats, r)), i.defineProperty(this, "_locale", { value: this._resolveLocale(t) }));
    var a = this._findPluralRuleFunction(this._locale),
        o = this._compilePattern(n, t, r, a),
        l = this;
    this.format = function (e) {
        return l._format(o, e);
    };
}
((t.default = s),
    i.defineProperty(s, "formats", {
        enumerable: !0,
        value: {
            number: { currency: { style: "currency" }, percent: { style: "percent" } },
            date: {
                short: { month: "numeric", day: "numeric", year: "2-digit" },
                medium: { month: "short", day: "numeric", year: "numeric" },
                long: { month: "long", day: "numeric", year: "numeric" },
                full: { weekday: "long", month: "long", day: "numeric", year: "numeric" },
            },
            time: {
                short: { hour: "numeric", minute: "numeric" },
                medium: { hour: "numeric", minute: "numeric", second: "numeric" },
                long: { hour: "numeric", minute: "numeric", second: "numeric", timeZoneName: "short" },
                full: { hour: "numeric", minute: "numeric", second: "numeric", timeZoneName: "short" },
            },
        },
    }),
    i.defineProperty(s, "__localeData__", { value: i.objCreate(null) }),
    i.defineProperty(s, "__addLocaleData", {
        value: function (e) {
            if (!(e && e.locale))
                throw Error("Locale data provided to IntlMessageFormat is missing a `locale` property");
            s.__localeData__[e.locale.toLowerCase()] = e;
        },
    }),
    i.defineProperty(s, "__parse", { value: o.default.parse }),
    i.defineProperty(s, "defaultLocale", { enumerable: !0, writable: !0, value: void 0 }),
    (s.prototype.resolvedOptions = function () {
        return { locale: this._locale };
    }),
    (s.prototype._compilePattern = function (e, t, r, n) {
        return new a.default(t, r, n).compile(e);
    }),
    (s.prototype._findPluralRuleFunction = function (e) {
        for (var t = s.__localeData__, r = t[e.toLowerCase()]; r;) {
            if (r.pluralRuleFunction) return r.pluralRuleFunction;
            r = r.parentLocale && t[r.parentLocale.toLowerCase()];
        }
        throw Error("Locale data added to IntlMessageFormat is missing a `pluralRuleFunction` for :" + e);
    }),
    (s.prototype._format = function (e, t) {
        var r,
            i,
            a,
            o,
            s,
            l = "";
        for (r = 0, i = e.length; r < i; r += 1) {
            if ("string" == typeof (a = e[r])) {
                l += a;
                continue;
            }
            if (((o = a.id), !(t && n.hop.call(t, o)))) throw Error("A value must be provided for: " + o);
            ((s = t[o]), a.options ? (l += this._format(a.getOption(s), t)) : (l += a.format(s)));
        }
        return l;
    }),
    (s.prototype._mergeFormats = function (e, t) {
        var r,
            a,
            o = {};
        for (r in e) n.hop.call(e, r) && ((o[r] = a = i.objCreate(e[r])), t && n.hop.call(t, r) && n.extend(a, t[r]));
        return o;
    }),
    (s.prototype._resolveLocale = function (e) {
        ("string" == typeof e && (e = [e]), (e = (e || []).concat(s.defaultLocale)));
        var t,
            r,
            n,
            i,
            a = s.__localeData__;
        for (t = 0, r = e.length; t < r; t += 1)
            for (n = e[t].toLowerCase().split("-"); n.length;) {
                if ((i = a[n.join("-")])) return i.locale;
                n.pop();
            }
        var o = e.pop();
        throw Error(
            "No locale data has been added to IntlMessageFormat for: " + e.join(", ") + ", or the default locale: " + o,
        );
    }));
