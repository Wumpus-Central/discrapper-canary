var r = n(506774),
    i = n(287809);
let u = new Set();
function c(e) {
    (r.w.set(s(), e.slice(-250)), u.forEach((e) => e()));
}
function s() {
    return `CapServerThreadVisits:${i.default.getCurrentUser()?.id ?? ""}`;
}
n.d(
    t,
    {},
    {
        K1: function (e) {
            return (u.add(e), () => u.delete(e));
        },
        V1: function (e) {
            return r.w.get(s(), [])?.includes(e) === !0;
        },
        iv: function () {
            return r.w.get(s(), []) ?? [];
        },
        j$: function (e) {
            c([...(r.w.get(s(), []) ?? []).filter((t) => t !== e), e]);
        },
        mz: c,
    },
);
