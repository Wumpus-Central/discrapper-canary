var i = n(73153),
    r = n(627363),
    a = n(587895);
let s = new Set(),
    l = null;
function o(e) {
    return !a.A.isHydrated(e) && !a.A.isFetchingApplication(e) && !a.A.didFetchingApplicationFail(e);
}
function d() {
    l = null;
    let e = [...s].filter(o);
    s.clear();
    for (let t = 0; t < e.length; t += 50)
        !(async function (e) {
            try {
                await r.Ay.fetchApplications(e, !1);
            } catch {
                i.h.dispatch({ type: "APPLICATIONS_FETCH_FAIL", applicationIds: e, isTransient: !0 });
            }
        })(e.slice(t, t + 50));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            null != e && o(e) && (s.add(e), (l ??= setTimeout(d, 0)));
        },
    },
);
