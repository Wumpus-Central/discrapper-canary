var r = E(855986),
    _ = E(73153),
    n = E(951178);
let i = [],
    a = i,
    c = "unattempted",
    s = new Set();
class u extends r.Ay.Store {
    static displayName = "ConjureServerWidgetStore";
    getProjects() {
        return a;
    }
    getProject(t) {
        return a.find((e) => e.application_id === t);
    }
    getFetchState() {
        return c;
    }
}
let d = new u(_.h, {
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START: function () {
        c = "loading";
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS: function (t) {
        let { projects: e } = t,
            E = e.filter((t) => {
                var e;
                return (
                    !s.has(t.id) &&
                    "guild" === (e = t).install_scope &&
                    e.supported_surfaces?.includes(n.q7.PROFILE_WIDGET) === !0
                );
            });
        ((a = 0 === E.length ? i : E), (c = "success"));
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL: function () {
        c = "error";
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (t) {
        let { projectId: e, forgotten: E } = t;
        if (!0 === E) return !1;
        s.add(e);
        let r = a.filter((t) => t.id !== e);
        if (r.length === a.length) return !1;
        a = 0 === r.length ? i : r;
    },
    LOGOUT: function () {
        ((a = i), (c = "unattempted"), s.clear());
    },
});
E.d(e, {}, { A: d });
