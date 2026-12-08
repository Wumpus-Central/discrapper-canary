var l = t(582128);
let i = (0, t(196765).v)(() => ({ request: null, startingProjectIds: new Set(), openingProjectIds: new Set() }));
function u(e, n, t) {
    let l = new Set(e);
    return (t ? l.add(n) : l.delete(n), l);
}
let a = new Map();
function r() {
    i.setState({ request: null });
}
function s(e) {
    return i.getState().request?.projectId === e;
}
t.d(
    n,
    {},
    {
        B0: function (e) {
            i.setState({ request: e });
        },
        EC: s,
        GC: r,
        Lm: function (e) {
            return i.getState().startingProjectIds.has(e);
        },
        Rr: function (e, n) {
            i.setState((t) => {
                let { openingProjectIds: l } = t;
                return { openingProjectIds: u(l, e, n) };
            });
        },
        ZJ: function (e) {
            return i((n) => n.request?.projectId === e || n.openingProjectIds.has(e));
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
                            let n = (a.get(e) ?? 1) - 1;
                            n > 0 ? a.set(e, n) : (a.delete(e), s(e) && r());
                        }
                    ),
                    [e],
                ),
                i((n) => (n.request?.projectId === e ? n.request : null))
            );
        },
        sB: function (e) {
            return i((n) => null != e && n.startingProjectIds.has(e));
        },
        zv: function (e, n) {
            i.setState((t) => {
                let { startingProjectIds: l } = t;
                return { startingProjectIds: u(l, e, n) };
            });
        },
    },
);
