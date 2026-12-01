t.AbstractTimeExpressionParser = void 0;
let n = r(115004);
t.AbstractTimeExpressionParser = class {
    constructor(e = !1) {
        ((this.cachedPrimaryPrefix = null),
            (this.cachedPrimarySuffix = null),
            (this.cachedPrimaryTimePattern = null),
            (this.cachedFollowingPhase = null),
            (this.cachedFollowingSuffix = null),
            (this.cachedFollowingTimePatten = null),
            (this.strictMode = e));
    }
    patternFlags() {
        return "i";
    }
    primaryPatternLeftBoundary() {
        return "(^|\\s|T|\\b)";
    }
    primarySuffix() {
        return "(?!/)(?=\\W|$)";
    }
    followingSuffix() {
        return "(?!/)(?=\\W|$)";
    }
    pattern(e) {
        return this.getPrimaryTimePatternThroughCache();
    }
    extract(e, t) {
        let r = this.extractPrimaryTimeComponents(e, t);
        if (!r) return (t[0].match(/^\d{4}/) ? (t.index += 4) : (t.index += t[0].length), null);
        let n = t.index + t[1].length,
            i = t[0].substring(t[1].length),
            a = e.createParsingResult(n, i, r);
        t.index += t[0].length;
        let o = e.text.substring(t.index),
            s = this.getFollowingTimePatternThroughCache().exec(o);
        return i.match(/^\d{3,4}/) &&
            s &&
            (s[0].match(/^\s*([+-])\s*\d{2,4}$/) || s[0].match(/^\s*([+-])\s*\d{2}\W\d{2}/))
            ? null
            : !s || s[0].match(/^\s*([+-])\s*\d{3,4}$/)
              ? this.checkAndReturnWithoutFollowingPattern(a)
              : ((a.end = this.extractFollowingTimeComponents(e, s, a)),
                a.end && (a.text += s[0]),
                this.checkAndReturnWithFollowingPattern(a));
    }
    extractPrimaryTimeComponents(e, t, r = !1) {
        let i = e.createParsingComponents(),
            a = 0,
            o = null,
            s = parseInt(t[2]);
        if (s > 100) {
            if ((4 == t[2].length && null == t[3] && !t[6]) || this.strictMode || null != t[3]) return null;
            ((a = s % 100), (s = Math.floor(s / 100)));
        }
        if (s > 24) return null;
        if (null != t[3]) {
            if (1 == t[3].length && !t[6]) return null;
            a = parseInt(t[3]);
        }
        if (a >= 60) return null;
        if ((s > 12 && (o = n.Meridiem.PM), null != t[6])) {
            if (s > 12) return null;
            let e = t[6][0].toLowerCase();
            ("a" == e && ((o = n.Meridiem.AM), 12 == s && (s = 0)),
                "p" == e && ((o = n.Meridiem.PM), 12 != s && (s += 12)));
        }
        if (
            (i.assign("hour", s),
            i.assign("minute", a),
            null !== o
                ? i.assign("meridiem", o)
                : s < 12
                  ? i.imply("meridiem", n.Meridiem.AM)
                  : i.imply("meridiem", n.Meridiem.PM),
            null != t[5])
        ) {
            let e = parseInt(t[5].substring(0, 3));
            if (e >= 1e3) return null;
            i.assign("millisecond", e);
        }
        if (null != t[4]) {
            let e = parseInt(t[4]);
            if (e >= 60) return null;
            i.assign("second", e);
        }
        return i;
    }
    extractFollowingTimeComponents(e, t, r) {
        let i = e.createParsingComponents();
        if (null != t[5]) {
            let e = parseInt(t[5].substring(0, 3));
            if (e >= 1e3) return null;
            i.assign("millisecond", e);
        }
        if (null != t[4]) {
            let e = parseInt(t[4]);
            if (e >= 60) return null;
            i.assign("second", e);
        }
        let a = parseInt(t[2]),
            o = 0,
            s = -1;
        if (
            (null != t[3] ? (o = parseInt(t[3])) : a > 100 && ((o = a % 100), (a = Math.floor(a / 100))),
            o >= 60 || a > 24)
        )
            return null;
        if ((a >= 12 && (s = n.Meridiem.PM), null != t[6])) {
            if (a > 12) return null;
            let e = t[6][0].toLowerCase();
            ("a" == e &&
                ((s = n.Meridiem.AM), 12 == a && ((a = 0), i.isCertain("day") || i.imply("day", i.get("day") + 1))),
                "p" == e && ((s = n.Meridiem.PM), 12 != a && (a += 12)),
                r.start.isCertain("meridiem") ||
                    (s == n.Meridiem.AM
                        ? (r.start.imply("meridiem", n.Meridiem.AM),
                          12 == r.start.get("hour") && r.start.assign("hour", 0))
                        : (r.start.imply("meridiem", n.Meridiem.PM),
                          12 != r.start.get("hour") && r.start.assign("hour", r.start.get("hour") + 12))));
        }
        return (
            i.assign("hour", a),
            i.assign("minute", o),
            s >= 0
                ? i.assign("meridiem", s)
                : r.start.isCertain("meridiem") && r.start.get("hour") > 12
                  ? r.start.get("hour") - 12 > a
                      ? i.imply("meridiem", n.Meridiem.AM)
                      : a <= 12 && (i.assign("hour", a + 12), i.assign("meridiem", n.Meridiem.PM))
                  : a > 12
                    ? i.imply("meridiem", n.Meridiem.PM)
                    : a <= 12 && i.imply("meridiem", n.Meridiem.AM),
            i.date().getTime() < r.start.date().getTime() && i.imply("day", i.get("day") + 1),
            i
        );
    }
    checkAndReturnWithoutFollowingPattern(e) {
        if (e.text.match(/^\d$/) || e.text.match(/^\d\d\d+$/) || e.text.match(/\d[apAP]$/)) return null;
        let t = e.text.match(/[^\d:.](\d[\d.]+)$/);
        if (t) {
            let e = t[1];
            if (this.strictMode || (e.includes(".") && !e.match(/\d(\.\d{2})+$/)) || parseInt(e) > 24) return null;
        }
        return e;
    }
    checkAndReturnWithFollowingPattern(e) {
        if (e.text.match(/^\d+-\d+$/)) return null;
        let t = e.text.match(/[^\d:.](\d[\d.]+)\s*-\s*(\d[\d.]+)$/);
        if (t) {
            if (this.strictMode) return null;
            let e = t[1],
                r = t[2];
            if (r.includes(".") && !r.match(/\d(\.\d{2})+$/)) return null;
            let n = parseInt(r),
                i = parseInt(e);
            if (n > 24 || i > 24) return null;
        }
        return e;
    }
    getPrimaryTimePatternThroughCache() {
        var e;
        let t = this.primaryPrefix(),
            r = this.primarySuffix();
        return this.cachedPrimaryPrefix === t && this.cachedPrimarySuffix === r
            ? this.cachedPrimaryTimePattern
            : ((this.cachedPrimaryTimePattern =
                  ((e = this.primaryPatternLeftBoundary()),
                  RegExp(
                      `${e}${t}(\\d{1,4})(?:(?:\\.|:|\u{FF1A})(\\d{1,2})(?:(?::|\u{FF1A})(\\d{2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${r}`,
                      this.patternFlags(),
                  ))),
              (this.cachedPrimaryPrefix = t),
              (this.cachedPrimarySuffix = r),
              this.cachedPrimaryTimePattern);
    }
    getFollowingTimePatternThroughCache() {
        let e = this.followingPhase(),
            t = this.followingSuffix();
        return this.cachedFollowingPhase === e && this.cachedFollowingSuffix === t
            ? this.cachedFollowingTimePatten
            : ((this.cachedFollowingTimePatten = RegExp(
                  `^(${e})(\\d{1,4})(?:(?:\\.|\\:|\\\u{FF1A})(\\d{1,2})(?:(?:\\.|\\:|\\\u{FF1A})(\\d{1,2})(?:\\.(\\d{1,6}))?)?)?(?:\\s*(a\\.m\\.|p\\.m\\.|am?|pm?))?${t}`,
                  "i",
              )),
              (this.cachedFollowingPhase = e),
              (this.cachedFollowingSuffix = t),
              this.cachedFollowingTimePatten);
    }
};
