var i = n(435558),
    r = n(855986),
    a = n(73153),
    s = n(385113);
let l = new Map();
function o(e) {
    let t = !1;
    return (
        Object.entries((0, i.groupBy)(e, (e) => e.application_id))
            .map((e) => {
                let [t, n] = e;
                return [
                    t,
                    n
                        .flatMap((e) => e.resolved_assets ?? [])
                        .filter((e) => {
                            let n;
                            return null == (n = l.get(t)?.[e.key]) || new Date(e.updated_at) > new Date(n.updated_at);
                        }),
                ];
            })
            .filter((e) => {
                let [t, n] = e;
                return n.length > 0;
            })
            .forEach((e) => {
                let [n, i] = e;
                return ((t = !0), l.set(n, { ...l.get(n), ...Object.fromEntries(i.map((e) => [e.key, e])) }));
            }),
        t
    );
}
function d(e) {
    return o(Object.values(e.configs).flat());
}
class c extends r.Ay.Store {
    static displayName = "ApplicationAssetsV2Store";
    initialize() {
        (this.waitFor(s.A), o(Object.values(s.A.getAllConfigsByApplication()).flat()));
    }
    getAssets(e) {
        return l.get(e);
    }
}
let u = new c(a.h, {
    LOGOUT: function () {
        l.clear();
    },
    APPLICATION_WIDGET_CONFIG_FETCH_SUCCESS: function (e) {
        return o(e.configs);
    },
    APPLICATION_WIDGET_CONFIG_FEATURED_FETCH_SUCCESS: d,
    APPLICATION_WIDGET_CONFIG_DEVELOPER_FETCH_SUCCESS: d,
});
n.d(t, {}, { A: u });
