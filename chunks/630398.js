(n.d(t, { A: () => I }), n(321073));
var i = n(582128),
    r = n(158390),
    l = n(855986),
    s = n(83880),
    a = n(934058),
    o = n(620632),
    d = n(73153),
    u = n(46653),
    c = n(951178),
    h = n(652215);
function m(e) {
    return { userId: e, inflight: !1, queued: !1, requestedVersion: null, enabledRequestedVersion: null, requests: 0 };
}
let g = m(void 0);
function p() {
    let e = u.default.getId();
    return (g.userId !== e && (g = m(e)), g);
}
async function f() {
    let e,
        t = p();
    if (t.inflight) {
        t.queued = !0;
        return;
    }
    ((t.inflight = !0), t.requests++);
    try {
        let { body: t } = await o.Bo.get({
            url: h.Rsh.CONJURE_PROJECTS,
            query: { supported_surfaces: c.q7.OVERLAY },
            rejectWithError: !0,
        });
        e = { type: "CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_SUCCESS", projects: t };
    } catch {
        e = { type: "CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_FAIL" };
    }
    ((t.inflight = !1), p() === t && (d.h.dispatch(e), t.queued && ((t.queued = !1), f())));
}
async function x(e) {
    let t;
    if (0 === e.length) return;
    if (e.length > 50) return void (await f());
    let n = p(),
        i = ++n.requests;
    try {
        let { body: n } = await o.Bo.get({
            url: h.Rsh.CONJURE_PROJECTS,
            query: { supported_surfaces: c.q7.OVERLAY, project_ids: e.join(",") },
            rejectWithError: !0,
        });
        t = { type: "CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_SUCCESS", projects: n, projectIds: e };
    } catch {
        t = { type: "CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_FAIL" };
    }
    p() === n && n.requests === i && d.h.dispatch(t);
}
var A = n(644434);
let E = new r.A(3e4, 3e5);
function S(e) {
    let t = [];
    for (let n of e) {
        let { guildId: e, projectId: i } = n.meta;
        null != e && "string" == typeof i && t.push(i);
    }
    return t.sort();
}
function I(e) {
    let { enabledOnly: t } = e,
        n = (0, l.bG)([a.A], () => a.A.getServerStaleVersion()),
        r = (0, l.bG)([a.A], () => a.A.getServerFetchFailures()),
        o = (0, l.yK)([s.A], () => (t ? S(s.A.getWidgetsByTypeAndLayout(h.uss.CONJURE, A.GJ)) : []), [t]),
        d = i.useRef(!1);
    (i.useEffect(() => {
        function e() {
            if (t) {
                let e;
                ((e = p()),
                    0 !== o.length &&
                        e.requestedVersion !== n &&
                        e.enabledRequestedVersion !== n &&
                        ((e.enabledRequestedVersion = n), x(o)));
            } else {
                let e;
                (e = p()).requestedVersion !== n && ((e.requestedVersion = n), f());
            }
        }
        if (!d.current) {
            if (((d.current = !0), t)) e();
            else ((p().requestedVersion = n), f());
            return;
        }
        let i = setTimeout(
            e,
            a.A.hasServerFetchSucceeded() || a.A.getServerProjects().length > 0 ? 2e3 + 3e4 * Math.random() : 0,
        );
        return () => clearTimeout(i);
    }, [n, t, o]),
        i.useEffect(() => {
            0 === r
                ? E.succeed()
                : E.pending ||
                  E.fail(() => {
                      t ? x(S(s.A.getWidgetsByTypeAndLayout(h.uss.CONJURE, A.GJ))) : f();
                  });
        }, [r, t]));
}
