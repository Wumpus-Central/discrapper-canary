var i = n(582242),
    r = n(906137),
    a = n(833643);
async function s(e) {
    let t = "/channels/@cap";
    (window.location.pathname === t || window.location.pathname.startsWith(`${t}/`)) && r.GR.preload();
    let [, n] = await Promise.all([(0, r.ZE)(), e()]);
    return n;
}
n(886707);
let l = (0, a.A)({
        createPromise: () =>
            s(() =>
                Promise.all([n.e(42972), n.e(434018), n.e(889447), n.e(463686), n.e(997110), n.e(631140)]).then(
                    n.bind(n, 349508),
                ),
            ),
        webpackId: 349508,
        name: "CapButton",
        prefetch: () => Promise.resolve(r.GR.preload()),
    }),
    o = (0, a.A)({
        createPromise: () =>
            s(() =>
                Promise.all([n.e(42972), n.e(434018), n.e(889447), n.e(463686), n.e(997110), n.e(631140)]).then(
                    n.bind(n, 288585),
                ),
            ),
        webpackId: 288585,
        name: "CapTitleBarButton",
    });
n.d(
    t,
    {},
    {
        AL: function () {
            return (0, i.A)();
        },
        H8: l,
        qy: o,
    },
);
