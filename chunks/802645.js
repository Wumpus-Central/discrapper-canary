var s = n(873298),
    l = n(73153),
    r = n(594061),
    i = n(617617),
    u = n(217366),
    a = n(179509),
    o = n(874421),
    c = n(886540),
    d = n(404373),
    f = n(738601),
    h = n(718299),
    A = n(34801);
let m = [h.A, A.A, a.A, u.Ay, i.A];
function E(e, t) {
    let n = e.conjure?.projects[t]?.sidebarDismissedAt,
        s = null != n ? Number(n) : 0;
    return s > 0 ? s : null;
}
n.d(
    t,
    {},
    {
        F4: m,
        _V: function (e) {
            let t = A.A.getVisit(e);
            if (null == t) return null;
            let n = E(i.A.settings, e);
            return null != n && t.openedAt <= n ? null : null != t.closedAt ? t.closedAt + 18e5 : 1 / 0;
        },
        gM: function (e) {
            let t,
                n,
                s = E(i.A.settings, e);
            if (null == s || (0, d.tz)(e)) return !1;
            let l =
                (n = [null != (t = (0, c.Ji)(a.A.getMessages(e))) ? (0, o.S)(t) : null, h.A.getTurnStartedAt(e)].filter(
                    (e) => null != e,
                )).length > 0
                    ? Math.max(...n)
                    : null;
            return null == l || l <= s;
        },
        k3: function (e, t) {
            l.h.dispatch({ type: "CONJURE_SERVER_PROJECT_VISIT", projectId: e, open: t });
        },
        tb: function (e) {
            let t = Date.now();
            ((0, d.rW)(e),
                r.wc.updateAsync(
                    "conjure",
                    (n) => {
                        for (let [s, l] of Object.entries(n.projects)) {
                            let r = Number(l.sidebarDismissedAt);
                            s === e ||
                                r <= 0 ||
                                t - r < 18e5 ||
                                (null == (0, f.AK)(s) &&
                                    (l.muted ? (l.sidebarDismissedAt = "0") : delete n.projects[s]));
                        }
                        n.projects[e] = s.Zy.create({ ...n.projects[e], sidebarDismissedAt: String(t) });
                    },
                    r.Sb.INFREQUENT_USER_ACTION,
                ));
        },
    },
);
