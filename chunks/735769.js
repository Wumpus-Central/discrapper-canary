var i = n(855986),
    r = n(73153);
let a = { chatOpen: !0, debugOpen: !1, previewSelection: null, chatScroll: null },
    s = null,
    l = !1,
    o = new Map(),
    d = new Map(),
    c = new Set();
class u extends i.Ay.Store {
    static displayName = "ConjurePagesStore";
    isOnPage() {
        return l;
    }
    getShownProjectId() {
        return l ? s : null;
    }
    getScrollTop(e) {
        return o.get(e) ?? 0;
    }
    getProjectView(e) {
        return d.get(e) ?? a;
    }
}
let _ = new u(r.h, {
    CONJURE_PAGES_VISIT: function (e) {
        return (!l || e.projectId !== s) && ((s = e.projectId), (l = !0), !0);
    },
    CONJURE_PAGES_LEAVE: function () {
        return !!l && ((l = !1), !0);
    },
    CONJURE_PAGES_SCROLL_SAVE: function (e) {
        let { key: t, scrollTop: n } = e;
        return (o.set(t, n), !1);
    },
    CONJURE_PAGES_PROJECT_VIEW_SAVE: function (e) {
        let { projectId: t, view: n } = e;
        return !c.has(t) && (d.set(t, { ...(d.get(t) ?? a), ...n }), !1);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return (c.add(t), d.delete(t), t === s && ((s = null), !0));
    },
    LOGOUT: function () {
        ((s = null), (l = !1), o.clear(), d.clear(), c.clear());
    },
});
n.d(t, {}, { A: _ });
