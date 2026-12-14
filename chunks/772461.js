n.d(t, { kA: () => h, x9: () => _, WT: () => f, _t: () => g });
var r = n(582128),
    s = n(855986),
    l = n(73153),
    i = n(975189);
let a = [],
    o = new Map(),
    d = new Map();
function u(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (e) => e;
    return e.length === t.length && e.every((e, r) => n(e) === n(t[r]));
}
class c extends s.Ay.Store {
    getApprovals(e) {
        return o.get(e) ?? a;
    }
    getAccess(e) {
        return d.get(e) ?? null;
    }
}
let p = new c(l.h, {
        CONJURE_HOST_APPROVALS_SET(e) {
            let { projectId: t, asks: n } = e;
            return !u(o.get(t) ?? a, n, (e) => e.id) && (o.set(t, n), !0);
        },
        CONJURE_HOST_ACCESS_SET(e) {
            let { projectId: t, requireApproval: n, allowedHosts: r } = e,
                s = d.get(t);
            return (
                !(s?.requireApproval === n && u(s.allowedHosts, r)) &&
                (d.set(t, { requireApproval: n, allowedHosts: r }), !0)
            );
        },
    }),
    _ = {
        host_approvals(e, t) {
            let { projectId: n } = t;
            l.h.dispatch({ type: "CONJURE_HOST_APPROVALS_SET", projectId: n, asks: e.asks });
        },
        host_access(e, t) {
            let { projectId: n } = t;
            l.h.dispatch({
                type: "CONJURE_HOST_ACCESS_SET",
                projectId: n,
                requireApproval: e.require_approval,
                allowedHosts: e.allowed_hosts,
            });
        },
    };
function h(e, t, n) {
    if ((0, i.b4)(e, "host approval", (e) => e.sendHostAccess({ type: "host_approval_answer", id: t, answer: n }))) {
        let n = p.getApprovals(e).filter((e) => e.id !== t);
        l.h.dispatch({ type: "CONJURE_HOST_APPROVALS_SET", projectId: e, asks: n });
    }
}
function f(e) {
    return (0, s.bG)([p], () => p.getApprovals(e), [e]);
}
function g(e) {
    return (function (e, t) {
        let [n, s] = r.useState(null);
        null != n && n === e && s(null);
        let l = null != n && n !== (e ?? !1),
            i = r.useCallback(() => !l || null == n || t(n), [l, n, t]);
        return { checked: n ?? e ?? !1, changed: l, setChecked: s, save: i };
    })(
        (0, s.bG)([p], () => p.getAccess(e)?.requireApproval ?? null, [e]),
        r.useCallback(
            (t) =>
                (0, i.b4)(e, "host approval setting", (e) =>
                    e.sendHostAccess({ type: "set_host_access", require_approval: t }),
                ),
            [e],
        ),
    );
}
