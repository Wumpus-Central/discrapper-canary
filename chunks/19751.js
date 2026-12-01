(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.makeDataFormatters = function (e, t, r = !1) {
        function a(e) {
            return r ? Object.assign(Object.assign({}, e), { localeMatcher: "lookup" }) : e;
        }
        return {
            formatDate(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.date, o);
                return i.dataFormatterCache.getDateTimeFormatter(e, a(s)).format(r);
            },
            formatDuration(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.time, o);
                return i.dataFormatterCache.getDurationFormatter(e, a(s)).format(r);
            },
            formatNumber(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.number, o);
                return i.dataFormatterCache.getNumberFormatter(e, a(s)).format(r);
            },
            formatList(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.list, o);
                return i.dataFormatterCache.getListFormatter(e, a(s)).format(r);
            },
            formatListToParts(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.list, o),
                    l = {};
                for (let e in r) l["$+/-$placeholder." + e] = r[e];
                return i.dataFormatterCache
                    .getListFormatter(e, a(s))
                    .formatToParts(Object.keys(l))
                    .map((e) => {
                        var t;
                        return (e.value = null != (t = l[e.value]) ? t : e.value);
                    });
            },
            formatRelativeTime(r, o, s) {
                let l = (0, n.resolveFormatConfigOptions)(t.relativeTime, s);
                return i.dataFormatterCache.getRelativeTimeFormatter(e, a(l)).format(r, o);
            },
            formatTime(r, o) {
                let s = (0, n.resolveFormatConfigOptions)(t.time, o);
                return i.dataFormatterCache.getDateTimeFormatter(e, a(s)).format(r);
            },
            getPluralRules: (t) => i.dataFormatterCache.getPluralRules(e, a(t)),
        };
    }));
let n = r(130125),
    i = r(573313);
