var n = r(582128),
    i = r(976245);
let a = (e) => e;
function o(e, t = a) {
    let r = n.useSyncExternalStore(
        e.subscribe,
        n.useCallback(() => t(e.getState()), [e, t]),
        n.useCallback(() => t(e.getInitialState()), [e, t]),
    );
    return (n.useDebugValue(r), r);
}
let s = (e) => {
    let t = (0, i.y)(e),
        r = (e) => o(t, e);
    return (Object.assign(r, t), r);
};
r.d(t, {}, { P: o, v: (e) => (e ? s(e) : s) });
