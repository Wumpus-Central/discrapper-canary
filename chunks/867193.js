var l = n(582128);
let r = 0,
    i = new Set();
function a(e) {
    return (i.add(e), () => i.delete(e));
}
function s() {
    return r;
}
n.d(
    t,
    {},
    {
        C: function (e) {
            if (e !== r) for (let t of ((r = e), [...i])) t();
        },
        V: function () {
            return l.useSyncExternalStore(a, s);
        },
    },
);
