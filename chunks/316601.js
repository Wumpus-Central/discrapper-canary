var i = n(855986),
    r = n(73153),
    a = n(951178);
let c = [],
    o = c,
    s = "unattempted";
function l(t) {
    return "guild" === t.install_scope && t.supported_surfaces?.includes(a.q7.PROFILE_WIDGET) === !0;
}
class u extends i.Ay.Store {
    static displayName = "ConjureServerWidgetStore";
    getProjects() {
        return o;
    }
    getProject(t) {
        return o.find((e) => e.application_id === t);
    }
    getFetchState() {
        return s;
    }
}
let d = new u(r.h, {
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START: function () {
        s = "loading";
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS: function (t) {
        let { projects: e } = t,
            n = e.filter(l);
        ((o = 0 === n.length ? c : n), (s = "success"));
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL: function () {
        s = "error";
    },
    LOGOUT: function () {
        ((o = c), (s = "unattempted"));
    },
});
n.d(e, {}, { A: d });
