n.d(t, { kA: () => h, x9: () => _, WT: () => f, _t: () => g });
var r = n(582128),
    l = n(855986),
    i = n(73153),
    s = n(975189);
let a = [],
    o = new Map(),
    d = new Map();
function u(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (e) => e;
    return e.length === t.length && e.every((e, r) => n(e) === n(t[r]));
}
class c extends l.Ay.Store {
    getApprovals(e) {
        return o.get(e) ?? a;
    }
    getAccess(e) {
        return d.get(e) ?? null;
    }
}
let p = new c(i.h, {
        CONJURE_HOST_APPROVALS_SET(e) {
            let { projectId: t, asks: n } = e;
            return !u(o.get(t) ?? a, n, (e) => e.id) && (o.set(t, n), !0);
        },
        CONJURE_HOST_ACCESS_SET(e) {
            let { projectId: t, requireApproval: n, allowedHosts: r } = e,
                l = d.get(t);
            return (
                !(l?.requireApproval === n && u(l.allowedHosts, r)) &&
                (d.set(t, { requireApproval: n, allowedHosts: r }), !0)
            );
        },
    }),
    _ = {
        host_approvals(e, t) {
            let { projectId: n } = t;
            i.h.dispatch({ type: "CONJURE_HOST_APPROVALS_SET", projectId: n, asks: e.asks });
        },
        host_access(e, t) {
            let { projectId: n } = t;
            i.h.dispatch({
                type: "CONJURE_HOST_ACCESS_SET",
                projectId: n,
                requireApproval: e.require_approval,
                allowedHosts: e.allowed_hosts,
            });
        },
    };
function h(e, t, n) {
    if ((0, s.b4)(e, "host approval", (e) => e.sendHostAccess({ type: "host_approval_answer", id: t, answer: n }))) {
        let n = p.getApprovals(e).filter((e) => e.id !== t);
        i.h.dispatch({ type: "CONJURE_HOST_APPROVALS_SET", projectId: e, asks: n });
    }
}
function f(e) {
    return (0, l.bG)([p], () => p.getApprovals(e), [e]);
}
function g(e) {
    return (function (e, t) {
        let [n, l] = r.useState(null);
        null != n && n === e && l(null);
        let i = null != n && n !== (e ?? !1),
            s = r.useCallback(() => !i || null == n || t(n), [i, n, t]);
        return { checked: n ?? e ?? !1, changed: i, setChecked: l, save: s };
    })(
        (0, l.bG)([p], () => p.getAccess(e)?.requireApproval ?? null, [e]),
        r.useCallback(
            (t) =>
                (0, s.b4)(e, "host approval setting", (e) =>
                    e.sendHostAccess({ type: "set_host_access", require_approval: t }),
                ),
            [e],
        ),
    );
}
