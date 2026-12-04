n.d(t, { kA: () => _, x9: () => h, t6: () => f, PI: () => E, WT: () => g, _t: () => S });
var r = n(582128),
    s = n(855986),
    i = n(73153),
    o = n(975189);
let l = [],
    a = new Map(),
    c = new Map();
function d(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (e) => e;
    return e.length === t.length && e.every((e, r) => n(e) === n(t[r]));
}
class u extends s.Ay.Store {
    getApprovals(e) {
        return a.get(e) ?? l;
    }
    getAccess(e) {
        return c.get(e) ?? null;
    }
}
let p = new u(i.h, {
        CONJURE_HOST_APPROVALS_SET(e) {
            let { projectId: t, asks: n } = e;
            return !d(a.get(t) ?? l, n, (e) => e.id) && (a.set(t, n), !0);
        },
        CONJURE_HOST_ACCESS_SET(e) {
            let { projectId: t, requireApproval: n, allowedHosts: r } = e,
                s = c.get(t);
            return (
                !(s?.requireApproval === n && d(s.allowedHosts, r)) &&
                (c.set(t, { requireApproval: n, allowedHosts: r }), !0)
            );
        },
    }),
    h = {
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
function _(e, t, n) {
    if ((0, o.b4)(e, "host approval", (e) => e.sendHostAccess({ type: "host_approval_answer", id: t, answer: n }))) {
        let n = p.getApprovals(e).filter((e) => e.id !== t);
        i.h.dispatch({ type: "CONJURE_HOST_APPROVALS_SET", projectId: e, asks: n });
    }
}
function f(e, t) {
    return (0, o.b4)(e, "allowed hosts", (e) => e.sendHostAccess({ type: "set_host_access", remove_host: t }));
}
function g(e) {
    return (0, s.bG)([p], () => p.getApprovals(e), [e]);
}
function E(e) {
    return (0, s.bG)(
        [p],
        () => {
            let t = p.getAccess(e);
            return t?.requireApproval === !0 ? t.allowedHosts : null;
        },
        [e],
    );
}
function S(e) {
    return (function (e, t) {
        let [n, s] = r.useState(null);
        null != n && n === e && s(null);
        let i = null != n && n !== (e ?? !1),
            o = r.useCallback(() => !i || null == n || t(n), [i, n, t]);
        return { checked: n ?? e ?? !1, changed: i, setChecked: s, save: o };
    })(
        (0, s.bG)([p], () => p.getAccess(e)?.requireApproval ?? null, [e]),
        r.useCallback(
            (t) =>
                (0, o.b4)(e, "host approval setting", (e) =>
                    e.sendHostAccess({ type: "set_host_access", require_approval: t }),
                ),
            [e],
        ),
    );
}
