var l = n(435558),
    s = n(855986),
    a = n(73153),
    i = n(385113);
let r = new Map();
function o(e) {
    let t = !1;
    return (
        Object.entries((0, l.groupBy)(e, (e) => e.application_id))
            .map((e) => {
                let [t, n] = e;
                return [
                    t,
                    n
                        .flatMap((e) => e.resolved_assets ?? [])
                        .filter((e) => {
                            let n;
                            return null == (n = r.get(t)?.[e.key]) || new Date(e.updated_at) > new Date(n.updated_at);
                        }),
                ];
            })
            .filter((e) => {
                let [t, n] = e;
                return n.length > 0;
            })
            .forEach((e) => {
                let [n, l] = e;
                return ((t = !0), r.set(n, { ...r.get(n), ...Object.fromEntries(l.map((e) => [e.key, e])) }));
            }),
        t
    );
}
function u(e) {
    return o(Object.values(e.configs).flat());
}
class c extends s.Ay.Store {
    static displayName = "ApplicationAssetsV2Store";
    initialize() {
        (this.waitFor(i.A), o(Object.values(i.A.getAllConfigsByApplication()).flat()));
    }
    getAssets(e) {
        return r.get(e);
    }
}
let d = new c(a.h, {
    LOGOUT: function () {
        r.clear();
    },
    APPLICATION_WIDGET_CONFIG_FETCH_SUCCESS: function (e) {
        return o(e.configs);
    },
    APPLICATION_WIDGET_CONFIG_FEATURED_FETCH_SUCCESS: u,
    APPLICATION_WIDGET_CONFIG_DEVELOPER_FETCH_SUCCESS: u,
});
n.d(t, {}, { A: d });
