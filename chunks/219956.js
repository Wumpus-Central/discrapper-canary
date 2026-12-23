var u = n(855986),
    l = n(381849),
    i = n(617617),
    r = n(217366),
    s = n(513425),
    a = n(404373),
    d = n(260498),
    c = n(189714),
    p = n(722701),
    o = n(811587),
    h = n(215380);
function g() {
    return { ...(0, l._e)(), weeks: h.default["ArVv/D"] };
}
let A = 221552 == n.j ? [d.Ay, s.A, r.Ay, i.A, p.A] : null;
n.d(
    e,
    {},
    {
        B$: function (t) {
            let e = t.id,
                n = (t.supported_surfaces?.length ?? 0) > 0,
                l = (0, o.uy)(t, null);
            return (0, u.cf)(A, () => {
                let t = p.A.getPublishStatus(e)?.publishState ?? null;
                return {
                    status: (function (t) {
                        let { thinking: e, publishState: n, everPublished: u } = t;
                        return e
                            ? "in_progress"
                            : null != n && ("nothing_built" === n || "not_live" === n || "live_outdated" === n)
                              ? "draft"
                              : (null != n && (0, o.lE)(n)) || u
                                ? "published"
                                : "draft";
                    })({ thinking: s.A.isThinking(e), publishState: t, everPublished: n }),
                    unread: (0, a.tz)(e) && !(0, c.j)(i.A.settings, e),
                    deleting: d.Ay.isProjectDeleting(e),
                    started: null != t ? "nothing_built" !== t : l,
                };
            }, [e, n, l]);
        },
        wc: function (t, e) {
            let n = null != t.updated_at ? Date.parse(t.updated_at) : 0 / 0;
            return Number.isNaN(n)
                ? null
                : (0, l.Ay)({ since: n, getFormatter: "full" === e ? g : l.i, includeWeeks: !0 });
        },
    },
);
