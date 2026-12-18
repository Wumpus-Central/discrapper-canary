var n = r(582128),
    a = r(649724);
function i(e) {
    return a.A.subscribe(e);
}
function o() {
    return a.A.getStorageStatus();
}
r.d(
    t,
    {},
    {
        A: function () {
            return (0, n.useSyncExternalStore)(i, o);
        },
    },
);
