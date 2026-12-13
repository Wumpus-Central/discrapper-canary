var r = E(855986),
    _ = E(73153),
    n = E(951178);
let c = [],
    i = c,
    s = "unattempted";
function a(t) {
    return "guild" === t.install_scope && t.supported_surfaces?.includes(n.q7.PROFILE_WIDGET) === !0;
}
class u extends r.Ay.Store {
    static displayName = "ConjureServerWidgetStore";
    getProjects() {
        return i;
    }
    getProject(t) {
        return i.find((e) => e.application_id === t);
    }
    getFetchState() {
        return s;
    }
}
let R = new u(_.h, {
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START: function () {
        s = "loading";
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS: function (t) {
        let { projects: e } = t,
            E = e.filter(a);
        ((i = 0 === E.length ? c : E), (s = "success"));
    },
    CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL: function () {
        s = "error";
    },
    LOGOUT: function () {
        ((i = c), (s = "unattempted"));
    },
});
E.d(e, {}, { A: R });
