var u = n(855986),
    l = n(381849),
    i = n(617617),
    r = n(217366),
    s = n(245179),
    a = n(404373),
    d = n(260498),
    p = n(951178),
    c = n(189714),
    o = n(722701),
    f = n(811587),
    h = n(738601),
    _ = n(313537),
    g = n(215380);
function A() {
    return { ...(0, l._e)(), weeks: g.default["ArVv/D"] };
}
let b = [d.Ay, s.A, r.Ay, i.A, o.A];
n.d(
    e,
    {},
    {
        B$: function (t) {
            let e = t.id,
                n = (t.supported_surfaces?.length ?? 0) > 0,
                l = (0, f.uy)(t, null);
            return (0, u.cf)(b, () => {
                let t = o.A.getPublishStatus(e)?.publishState ?? null;
                return {
                    status: (function (t) {
                        let { thinking: e, publishState: n, everPublished: u } = t;
                        return e
                            ? "in_progress"
                            : null != n && ("nothing_built" === n || "not_live" === n || "live_outdated" === n)
                              ? "draft"
                              : (null != n && (0, f.lE)(n)) || u
                                ? "published"
                                : "draft";
                    })({ thinking: (0, h.pP)(e), publishState: t, everPublished: n }),
                    unread: (0, a.tz)(e) && !(0, c.j)(i.A.settings, e),
                    deleting: d.Ay.isProjectDeleting(e),
                    started: null != t ? "nothing_built" !== t : l,
                };
            }, [e, n, l]);
        },
        ie: function (t) {
            return null != (0, _.fL)(t) && !(0, p.pL)(t);
        },
        wc: function (t, e) {
            let n = null != t.updated_at ? Date.parse(t.updated_at) : 0 / 0;
            return Number.isNaN(n)
                ? null
                : (0, l.Ay)({ since: n, getFormatter: "full" === e ? A : l.i, includeWeeks: !0 });
        },
    },
);
