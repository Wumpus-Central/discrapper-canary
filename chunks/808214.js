r.d(t, { $: () => p, l: () => y });
var l = r(582128),
    n = r(855986),
    s = r(738601),
    a = r(73153),
    i = r(539606);
let u = { collapsedByKey: {} },
    o = u;
class d extends n.Ay.PersistedStore {
    static displayName = "ConjureProjectGroupsCollapseStore";
    static persistKey = "ConjureProjectGroupsCollapse";
    initialize(e) {
        o = e ?? u;
    }
    getState() {
        return o;
    }
    isCollapsed(e) {
        return o.collapsedByKey[e] ?? e === i.H;
    }
}
let c = new d(a.h, {
    CONJURE_PROJECT_GROUP_COLLAPSE_SET: function (e) {
        let { key: t, collapsed: r } = e;
        return o.collapsedByKey[t] !== r && ((o = { collapsedByKey: { ...o.collapsedByKey, [t]: r } }), !0);
    },
});
function p(e) {
    return (0, n.bG)(
        s.Nl,
        () => {
            let t = null;
            for (let r of e) {
                let e = (0, s.AK)(r.id);
                if ("working" === e) return "working";
                "unread" === e && (t = "unread");
            }
            return t;
        },
        [e],
    );
}
function y(e, t) {
    let r = (0, n.bG)([c], () => c.isCollapsed(e)),
        [s, i] = l.useState(!1);
    s && !t && i(!1);
    let u = r && (!t || s),
        o = l.useCallback(() => {
            (a.h.dispatch({ type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key: e, collapsed: !u }), t && i(!0));
        }, [e, u, t]);
    return { collapsed: u, toggle: o };
}
