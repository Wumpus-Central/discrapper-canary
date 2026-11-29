n.d(e, { A: () => j });
var t = n(582128),
    a = n(855986),
    i = n(587895),
    r = n(287809),
    u = n(260498),
    s = n(73153),
    c = n(729160);
let o = new Map();
class d extends a.Ay.Store {
    getStatus(l) {
        let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return o.get((0, c.Pl)(l, e)) ?? null;
    }
}
let f = new d(s.h, {
    CONJURE_SHARED_PROJECT_STATUS: function (l) {
        let { linkCode: e, status: n } = l;
        if (null != n) o.set(e, n);
        else if (!o.delete(e)) return !1;
    },
    LOGOUT: function () {
        if (0 === o.size) return !1;
        o.clear();
    },
});
var g = n(158390),
    p = n(627363),
    y = n(233470),
    h = n(714020),
    m = n(652215);
let A = null;
function v() {
    if (null != A) {
        for (let l of A.backoffs.values()) l.cancel();
        A = null;
    }
}
function b(l, e) {
    s.h.dispatch({ type: "CONJURE_SHARED_PROJECT_STATUS", linkCode: l, status: e });
}
function j(l) {
    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = (0, a.bG)([f], () => f.getStatus(l, e), [l, e]),
        s = (0, a.bG)([i.A], () => i.A.getApplication(l) ?? null, [l]),
        o = n?.type === "ready" ? n.projectId : null,
        d = (0, a.bG)([u.Ay], () => (null != o ? (u.Ay.getProject(o) ?? null) : null), [o]),
        j = (0, a.bG)([r.default], () => r.default.getCurrentUser()?.id ?? null),
        x = null == n || (null != o && null == d);
    return (
        t.useEffect(() => {
            x &&
                null != j &&
                (function (l) {
                    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        n =
                            ((null != A && (0, y.a3)(A.session)) ||
                                (v(),
                                (A = {
                                    session: (0, y.gg)(),
                                    loading: new Set(),
                                    backoffs: new Map(),
                                    ticketOnlyProjectIds: new Set(),
                                })),
                            A);
                    if (null == n.session.userId) return;
                    let t = (0, c.Pl)(l, e);
                    if (n.loading.has(t) || n.backoffs.get(t)?.pending === !0) return;
                    let a = f.getStatus(l, e);
                    (null == a || ("ready" === a.type && null == u.Ay.getProject(a.projectId))) &&
                        (async function l(e, n, t) {
                            let a = (0, c.Pl)(n, t);
                            (e.loading.add(a), null == f.getStatus(n, t) && b(a, { type: "loading" }));
                            let r = null;
                            try {
                                r = await (async function (l, e, n) {
                                    i.A.isHydrated(l) || (await p.Ay.fetchApplications([l]));
                                    let t = i.A.getApplication(l)?.conjureProjectId;
                                    if (null == t) return { type: "unavailable" };
                                    let a = null != u.Ay.getProject(t) && !n.ticketOnlyProjectIds.has(t);
                                    if (null == e && a) return { type: "ready", projectId: t, ticketValid: !1 };
                                    if ((await (0, y.b8)(), u.Ay.getProjectLimitFailureCode() === m.t02.INVALID_ACCESS))
                                        return { type: "info_only" };
                                    let r = !1;
                                    try {
                                        let l = await (0, y.U1)(t, void 0, n.session, e ?? void 0);
                                        r = null != e && !0 === l.body.share_ticket_valid;
                                    } catch (l) {
                                        switch ((0, h.A)(l)) {
                                            case m.t02.INVALID_ACCESS:
                                            case m.t02.UNKNOWN_CONJURE_PROJECT:
                                                return null != e && (0, c.BL)(e)
                                                    ? { type: "expired" }
                                                    : { type: "no_access" };
                                            default:
                                                throw l;
                                        }
                                    }
                                    return (
                                        null == e
                                            ? n.ticketOnlyProjectIds.delete(t)
                                            : r && !a && n.ticketOnlyProjectIds.add(t),
                                        { type: "ready", projectId: t, ticketValid: r }
                                    );
                                })(n, t, e);
                            } catch {}
                            if ((e.loading.delete(a), e !== A || !(0, y.a3)(e.session))) {
                                A?.loading.has(a) !== !0 && f.getStatus(n, t)?.type === "loading" && b(a, null);
                                return;
                            }
                            let s = e.backoffs.get(a);
                            if (null == r) {
                                (null == s && ((s = new g.A(5e3, 3e5)), e.backoffs.set(a, s)),
                                    s.fail(() => {
                                        e !== A || e.loading.has(a) || l(e, n, t);
                                    }));
                                return;
                            }
                            (s?.succeed(), e.backoffs.delete(a), b(a, r));
                        })(n, l, e);
                })(l, e);
        }, [l, e, x, j]),
        t.useMemo(
            () =>
                null == n || "loading" === n.type
                    ? { type: "loading" }
                    : "unavailable" === n.type || "no_access" === n.type || "expired" === n.type
                      ? { type: n.type }
                      : null == s
                        ? { type: "unavailable" }
                        : "info_only" === n.type
                          ? { type: "info_only", application: s }
                          : null == d
                            ? { type: "loading" }
                            : { type: "ready", application: s, project: d, canRemix: n.ticketValid || (0, u.H_)(d) },
            [n, s, d],
        )
    );
}
s.h.subscribe("LOGOUT", v);
