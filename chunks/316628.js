var i = n(73153),
    r = n(439372);
class a extends r.A {
    actions = { CONJURE_PROJECT_UPDATE: l };
}
let s = new a();
function l(e) {
    let { projectId: t, removed: n } = e;
    n && i.h.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: t });
}
n.d(t, {}, { A: s });
