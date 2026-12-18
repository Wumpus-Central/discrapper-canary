var r = n(873298),
    o = n(73153),
    a = n(594061),
    i = n(617617),
    l = n(217366),
    s = n(513425),
    _ = n(874421),
    c = n(886540),
    d = n(404373),
    p = n(738601),
    u = n(718299),
    m = n(34801);
let g = 221552 == n.j ? [u.A, m.A, s.A, l.Ay, i.A] : null;
function h(e, t) {
    let n = e.conjure?.projects[t]?.sidebarDismissedAt,
        r = null != n ? Number(n) : 0;
    return r > 0 ? r : null;
}
n.d(
    t,
    {},
    {
        F4: g,
        _V: function (e) {
            let t = m.A.getVisit(e);
            if (null == t) return null;
            let n = h(i.A.settings, e);
            return null != n && t.openedAt <= n ? null : null != t.closedAt ? t.closedAt + 18e5 : 1 / 0;
        },
        gM: function (e) {
            let t,
                n,
                r = h(i.A.settings, e);
            if (null == r || (0, d.tz)(e)) return !1;
            let o =
                (n = [null != (t = (0, c.Ji)(s.A.getMessages(e))) ? (0, _.S)(t) : null, u.A.getTurnStartedAt(e)].filter(
                    (e) => null != e,
                )).length > 0
                    ? Math.max(...n)
                    : null;
            return null == o || o <= r;
        },
        k3: function (e, t) {
            o.h.dispatch({ type: "CONJURE_SERVER_PROJECT_VISIT", projectId: e, open: t });
        },
        tb: function (e) {
            let t = Date.now();
            ((0, d.rW)(e),
                a.wc.updateAsync(
                    "conjure",
                    (n) => {
                        for (let [r, o] of Object.entries(n.projects)) {
                            let a = Number(o.sidebarDismissedAt);
                            r === e ||
                                a <= 0 ||
                                t - a < 18e5 ||
                                (null == (0, p.AK)(r) &&
                                    (o.muted ? (o.sidebarDismissedAt = "0") : delete n.projects[r]));
                        }
                        n.projects[e] = r.Zy.create({ ...n.projects[e], sidebarDismissedAt: String(t) });
                    },
                    a.Sb.INFREQUENT_USER_ACTION,
                ));
        },
    },
);
