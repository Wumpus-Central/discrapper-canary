let i;
(n(321073), (i = n(4472).A));
let r = [],
    a = !1;
function s() {
    ((a = !1), i.removeOnlineCallback(l));
}
function l() {
    (r.forEach((e) => e()), (r.length = 0), s());
}
function o(e) {
    return e?.reason !== void 0 ? e.reason : Error("Waiting for the network was aborted");
}
let d = {
    ...i,
    awaitOnline: (e) =>
        new Promise((t, n) => {
            if (e?.aborted === !0) return n(o(e));
            if (i.isOnline()) return t();
            let d = () => {
                    (e?.removeEventListener("abort", c), t());
                },
                c = () => {
                    let t = r.indexOf(d);
                    (-1 !== t && r.splice(t, 1), 0 === r.length && a && s(), n(o(e)));
                };
            (r.push(d), e?.addEventListener("abort", c, { once: !0 }), a || ((a = !0), i.addOnlineCallback(l)));
        }),
};
n.d(t, {}, { A: d });
