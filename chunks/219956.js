var n = u(855986),
    l = u(381849),
    i = u(617617),
    r = u(217366),
    s = u(179509),
    a = u(404373),
    d = u(260498),
    p = u(189714),
    c = u(722701),
    o = u(811587),
    h = u(738601),
    A = u(894443),
    _ = u(215380);
function f() {
    return { ...(0, l._e)(), weeks: _.default["ArVv/D"] };
}
let g = [d.Ay, s.A, A.A, r.Ay, i.A, c.A];
u.d(
    e,
    {},
    {
        B$: function (t) {
            let e = t.id,
                u = (t.supported_surfaces?.length ?? 0) > 0,
                l = (0, o.uy)(t, null);
            return (0, n.cf)(g, () => {
                let t = c.A.getPublishStatus(e)?.publishState ?? null;
                return {
                    status: (function (t) {
                        let { thinking: e, publishState: u, everPublished: n } = t;
                        return e
                            ? "in_progress"
                            : null != u && ("nothing_built" === u || "not_live" === u || "live_outdated" === u)
                              ? "draft"
                              : (null != u && (0, o.lE)(u)) || n
                                ? "published"
                                : "draft";
                    })({ thinking: (0, h.pP)(e), publishState: t, everPublished: u }),
                    unread: (0, a.tz)(e) && !(0, p.j)(i.A.settings, e),
                    deleting: d.Ay.isProjectDeleting(e),
                    started: null != t ? "nothing_built" !== t : l,
                };
            }, [e, u, l]);
        },
        wc: function (t, e) {
            let u = null != t.updated_at ? Date.parse(t.updated_at) : 0 / 0;
            return Number.isNaN(u)
                ? null
                : (0, l.Ay)({ since: u, getFormatter: "full" === e ? f : l.i, includeWeeks: !0 });
        },
    },
);
