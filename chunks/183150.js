let u;
var r = n(582128);
let s = {},
    a = new Set();
function o() {
    for (let e of a) e();
}
function c(e) {
    return (a.add(e), () => a.delete(e));
}
function i() {
    return () => {};
}
n.d(
    t,
    {},
    {
        AK: function (e, t) {
            u?.setCapRequestRunExpanded(e, t);
        },
        LZ: function (e) {
            return u?.getCapRequestGroupLabel(e);
        },
        MR: function (e) {
            let t = r.useCallback(() => u?.getGroupVersion(e) ?? s, [e]);
            return r.useSyncExternalStore(c, t);
        },
        O: function (e) {
            u?.resetCapRequestPresentationInputs(e);
        },
        PN: function (e, t) {
            u?.prepareCapRequestMessageInputs(e, t);
        },
        T4: function (e) {
            null == u && ((u = e), e.subscribe(o), o());
        },
        nD: function (e, t, n, s) {
            let [a] = r.useState(() => Symbol("requestStream")),
                o = r.useSyncExternalStore(n ? c : i, () => u?.getAccountId()),
                p = r.useCallback(() => (n && s === o ? (u?.getPreparedStream(a, e, t) ?? e) : e), [a, e, t, n, s, o]),
                l = r.useSyncExternalStore(n ? c : i, p);
            return (
                r.useLayoutEffect(() => {
                    if (n && s === o) return (u?.setStreamInput(a, e, t, s), () => u?.releaseStream(a));
                }, [a, e, t, n, s, o]),
                l
            );
        },
        qj: function (e) {
            u?.registerCapRequestProjectionErrorHandler(e);
        },
        sl: function (e) {
            return u?.isCapRequestRunExpanded(e) ?? !1;
        },
        z3: function (e, t) {
            u?.publishCapRequestGroups(e, t);
        },
    },
);
