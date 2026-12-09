var r = n(855986),
    s = n(73153),
    c = n(951178);
let i = [],
    u = i,
    E = "unattempted";
function _(t) {
    return "guild" === t.install_scope && t.supported_surfaces?.includes(c.q7.PROFILE_WIDGET) === !0;
}
class o extends r.Ay.Store {
    static displayName = "ConjureServerWidgetStore";
    getProjects() {
        return u;
    }
    getProject(t) {
        return u.find((e) => e.application_id === t);
    }
    getFetchState() {
        return E;
    }
}
let a = new o(s.h, {
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START: function () {
        E = "loading";
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS: function (t) {
        let { projects: e } = t,
            n = e.filter(_);
        ((u = 0 === n.length ? i : n), (E = "success"));
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL: function () {
        E = "error";
    },
    LOGOUT: function () {
        ((u = i), (E = "unattempted"));
    },
});
n.d(e, {}, { A: a });
