var n = r(582128),
    i = r(97729),
    a = r(976245);
let { useSyncExternalStoreWithSelector: o } = i,
    s = (e) => e;
function l(e, t = s, r) {
    let i = o(e.subscribe, e.getState, e.getInitialState, t, r);
    return (n.useDebugValue(i), i);
}
let u = (e, t) => {
    let r = (0, a.y)(e),
        n = (e, n = t) => l(r, e, n);
    return (Object.assign(n, r), n);
};
r.d(t, {}, { h: (e, t) => (e ? u(e, t) : u), n: l });
