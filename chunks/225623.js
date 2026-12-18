let n;
r.d(t, { A: () => I, _: () => A });
var a = r(582128),
    i = r(855986),
    o = r(449275),
    l = r(626584),
    s = r(773669),
    c = r(46653);
r(321073);
var d = r(435558),
    u = r(381849),
    p = r(92414);
let _ = { relativeTime: "", fullDate: "" };
function h(e, t) {
    if (!Number.isFinite(e)) return;
    let r = t - e;
    if (r < 12e4) return e + 12e4;
    let n = 31104e6;
    return (
        r < 36e5 ? (n = 6e4) : r < 864e5 ? (n = 36e5) : r < 2592e6 ? (n = 864e5) : r < 31104e6 && (n = 2592e6),
        e + (Math.floor(r / n) + 1) * n
    );
}
function m(e, t) {
    return (
        e.ownerId === t.ownerId &&
        e.timestamp === t.timestamp &&
        e.abbreviated === t.abbreviated &&
        e.locale === t.locale &&
        !!e.includeFullDate == !!t.includeFullDate
    );
}
function g(e, t) {
    return (0, u.Ay)({ since: e, getFormatter: t ? u.i : u._e });
}
let f = (0, d.memoize)((e) => new Intl.DateTimeFormat(e, { dateStyle: "full", timeStyle: "long" }));
function v(e) {
    return f(s.default.locale).format(e);
}
let x = new Set(),
    y = new l.A("CapRelativeTimePresentation"),
    b = new (class {
        notify;
        reportError;
        format;
        formatDate;
        views = new Map();
        clock;
        constructor(e, t, r = g, n = v) {
            ((this.notify = e),
                (this.reportError = t),
                (this.format = r),
                (this.formatDate = n),
                (this.clock = new p.b(() => this.tick())));
        }
        prepare(e, t) {
            let r = this.views.get(e),
                n = Date.now();
            if (null != r && m(r.input, t) && (null == r.nextChange || r.nextChange > n)) return !1;
            let a = this.format(t.timestamp, t.abbreviated),
                i = "";
            return (
                t.includeFullDate && (i = this.formatDate(t.timestamp)),
                this.views.set(e, {
                    input: { ...t },
                    snapshot: { relativeTime: a, fullDate: i },
                    nextChange: h(t.timestamp, n),
                }),
                this.schedule(),
                !0
            );
        }
        get(e, t) {
            return this.getSnapshot(e, t).relativeTime;
        }
        getSnapshot(e, t) {
            let r = this.views.get(e);
            return null != r && m(r.input, t) ? r.snapshot : _;
        }
        release(e, t) {
            let r = this.views.get(e);
            null != r && r.input.ownerId === t && (this.views.delete(e), this.schedule());
        }
        schedule() {
            let e = [];
            for (let { nextChange: t } of this.views.values()) null != t && e.push(t);
            this.clock.schedule(e);
        }
        refreshLocale() {
            this.tick(!0);
        }
        tick() {
            let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                t = Date.now(),
                r = !1;
            for (let n of this.views.values())
                if (e || (null != n.nextChange && !(n.nextChange > t))) {
                    try {
                        let t = this.format(n.input.timestamp, n.input.abbreviated),
                            a = n.snapshot.fullDate;
                        (e && n.input.includeFullDate && (a = this.formatDate(n.input.timestamp)),
                            (t !== n.snapshot.relativeTime || a !== n.snapshot.fullDate) &&
                                ((n.snapshot = { relativeTime: t, fullDate: a }), (r = !0)));
                    } catch (e) {
                        this.reportError(e);
                    }
                    n.nextChange = h(n.input.timestamp, t);
                }
            (this.schedule(), r && this.notify());
        }
    })(k, (e) => y.error("Unable to prepare relative timestamp", e));
function k() {
    for (let e of x) e();
}
function C(e) {
    return (
        0 === x.size && (n = (0, o.I)(() => b.refreshLocale())),
        x.add(e),
        () => {
            (x.delete(e), 0 === x.size && (n?.(), (n = void 0)));
        }
    );
}
function A(e) {
    let { timestamp: t, abbreviated: r = !0, includeFullDate: n = !1 } = e,
        [o] = a.useState(() => Symbol("relativeTimestamp")),
        l = (0, i.bG)([c.default], () => c.default.getId() ?? void 0),
        d = (0, i.bG)([s.default], () => s.default.locale),
        u = a.useCallback(
            () => b.getSnapshot(o, { ownerId: l, timestamp: t, abbreviated: r, locale: d, includeFullDate: n }),
            [o, l, t, r, d, n],
        ),
        p = a.useSyncExternalStore(C, u);
    return (
        a.useLayoutEffect(() => {
            try {
                b.prepare(o, { ownerId: l, timestamp: t, abbreviated: r, locale: d, includeFullDate: n }) && k();
            } catch (e) {
                y.error("Unable to prepare relative timestamp", e);
            }
            return () => b.release(o, l);
        }, [o, l, t, r, d, n]),
        p
    );
}
function I(e) {
    return A(e).relativeTime;
}
