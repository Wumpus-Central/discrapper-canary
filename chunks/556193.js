n.d(t, { A: () => E });
var i = n(73153),
    r = n(256311),
    a = n(439372),
    s = n(773669),
    l = n(403362),
    o = n(661191),
    d = n(883600),
    u = n(856383),
    c = n(212031);
class _ extends a.A {
    actions = { POST_CONNECTION_OPEN: (e) => this.handleConnectionOpen(e) };
    handleConnectionOpen = async (e) => {
        try {
            let e;
            if ((0, l.iT)()) return;
            let t = await r.A.fetchChangelogConfig(),
                n = t.body,
                a =
                    ((e = parseInt("701216")),
                    Number.isNaN(e) &&
                        (u.A.captureMessage("Trying to open a changelog for an invalid build number 701216"), (e = 0)),
                    e),
                _ = (function (e, t) {
                    let n = 0,
                        i = null;
                    for (var [r, { min_version: a }] of Object.entries(e)) a <= t && a > n && ((n = a), (i = r));
                    return i;
                })(n, a);
            if (
                (i.h.dispatch({ type: "CHANGE_LOG_SET_CONFIG", config: t.body, latestChangelogId: _ }),
                null == _ || !0 !== n[_].show_on_startup)
            )
                return;
            let E = d.A.lastSeenChangelogId(),
                f = d.A.lastSeenChangelogDate();
            if (null != E && 0 >= o.default.compare(_, E)) return;
            let A = await r.A.fetchChangelog(_, s.default.locale);
            if (null == A) return;
            if (null == f || null == d.A.lastSeenChangelogDate()) return void r.A.markChangelogAsSeen(_, A.date);
            if (d.A.isLocked()) return;
            new Date(A.date) > new Date(f) && (0, c.j)();
        } finally {
            i.h.dispatch({ type: "CHANGE_LOG_RESOLVED" });
        }
    };
}
let E = new _();
