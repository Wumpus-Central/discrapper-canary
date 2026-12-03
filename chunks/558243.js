t.r(e);
var i = t(456032),
    n = t(298232),
    r = t(301621),
    d = t(671214),
    s = t(892485),
    c = t(282804),
    u = ({ manager: a, onFinish: e }) => {
        let [t, r] = (0, n.u)(() => a ?? (0, c.createAntifraudManager)(), { manageLifecycle: !a });
        return (
            (0, i._)(() => {
                a || r.load();
            }, [r, a]),
            (0, n.c)({ status: "finished" === t.status ? "finished" : "loading", onFinish: e }),
            (0, i.v)(d.t, { fullScreen: !0 })
        );
    },
    h = ({ manager: a, onFinish: e }) => (0, i.v)(r.t, { children: (0, i.v)(u, { manager: a, onFinish: e }) });
((0, s.t)(h, "incode-antifraud"), t.d(e, {}, { Antifraud: h }));
