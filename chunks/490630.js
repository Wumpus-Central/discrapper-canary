n.d(t, { A: () => c, R: () => h });
var i = n(73153),
    r = n(998979),
    l = n(276983),
    s = n(947980),
    a = n(661943),
    o = n(477900);
n(582128);
var d = n(192308);
function u(e) {
    let t = e.application_id;
    return (e.overlay_widget?.device_permissions ?? []).filter(
        (e) => (0, l.de)(e) && "granted" !== r.A.getDecision(t, e),
    );
}
async function c(e) {
    let { modalContextKey: t, position: r } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (
        !(await (function (e) {
            let { project: t, modalContextKey: i } = e,
                r = !1;
            return new Promise((e) => {
                !(async function () {
                    try {
                        await (0, d.mM)(
                            async () => {
                                let { default: e } = await Promise.all([n.e(984955), n.e(649703)]).then(
                                    n.bind(n, 729882),
                                );
                                return (n) =>
                                    (0, o.jsx)(e, {
                                        ...n,
                                        project: t,
                                        onDecide: (e) => {
                                            r = e;
                                        },
                                    });
                            },
                            { contextKey: i, onCloseCallback: () => e(r) },
                        );
                    } catch {
                        e(!1);
                    }
                })();
            });
        })({ project: e, modalContextKey: t }))
    )
        return !1;
    let l = u(e);
    if (l.length > 0) {
        if (!0 !== (await (0, s.A)({ appName: e.name, iframeId: null, modalContextKey: t, permissions: l }))) return !1;
        i.h.dispatch({
            type: "CONJURE_DEVICE_PERMISSIONS_DECIDE",
            applicationId: e.application_id,
            permissions: l,
            allowed: !0,
        });
    }
    return ((0, a.$x)(e, r), !0);
}
function h(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = e.application_id;
    t && u(e).length > 0 ? c(e, n) : (0, a.ht)(i, !t);
}
