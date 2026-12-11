var l = n(582128);
let i = (0, n(196765).v)(() => ({ request: null, startingProjectIds: new Set(), openingProjectIds: new Set() }));
function r(e, t, n) {
    let l = new Set(e);
    return (n ? l.add(t) : l.delete(t), l);
}
let a = new Map();
function u() {
    i.setState({ request: null });
}
function o(e) {
    return i.getState().request?.projectId === e;
}
n.d(
    t,
    {},
    {
        B0: function (e) {
            i.setState({ request: e });
        },
        EC: o,
        GC: u,
        Lm: function (e) {
            return i.getState().startingProjectIds.has(e);
        },
        Rr: function (e, t) {
            i.setState((n) => {
                let { openingProjectIds: l } = n;
                return { openingProjectIds: r(l, e, t) };
            });
        },
        ZJ: function (e) {
            return i((t) => t.request?.projectId === e || t.openingProjectIds.has(e));
        },
        aC: function (e) {
            return (a.get(e) ?? 0) > 0;
        },
        d8: function (e) {
            return (
                l.useEffect(
                    () => (
                        a.set(e, (a.get(e) ?? 0) + 1),
                        () => {
                            let t = (a.get(e) ?? 1) - 1;
                            t > 0 ? a.set(e, t) : (a.delete(e), o(e) && u());
                        }
                    ),
                    [e],
                ),
                i((t) => (t.request?.projectId === e ? t.request : null))
            );
        },
        sB: function (e) {
            return i((t) => null != e && t.startingProjectIds.has(e));
        },
        zv: function (e, t) {
            i.setState((n) => {
                let { startingProjectIds: l } = n;
                return { startingProjectIds: r(l, e, t) };
            });
        },
    },
);
