var s = n(582128);
let r = new Map(),
    d = new Map(),
    i = new Map();
function u(e) {
    return (r.has(e) || r.set(e, !1), r.get(e));
}
function o(e) {
    var t;
    let n, s, r, u;
    return (
        d.has(e) ||
            (d.set(e, new Set()),
            i.set(
                e,
                ((t = e),
                (n = (e) => {
                    a(e.shiftKey, t);
                }),
                (s = (e) => {
                    a(e.shiftKey, t);
                }),
                (r = (e) => {
                    a(e.shiftKey, t);
                }),
                (u = () => {
                    a(!1, t);
                }),
                t.addEventListener("keydown", n),
                t.addEventListener("keyup", s),
                t.addEventListener("mousemove", r),
                t.addEventListener("blur", u),
                () => {
                    (t.removeEventListener("keydown", n),
                        t.removeEventListener("keyup", s),
                        t.removeEventListener("mousemove", r),
                        t.removeEventListener("blur", u));
                }),
            )),
        d.get(e)
    );
}
function a(e, t) {
    e !== u(t) && (r.set(t, e), o(t).forEach((t) => t(e)));
}
n.d(
    t,
    {},
    {
        A: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
                [t, n] = s.useState(u(e));
            return (
                s.useEffect(() => {
                    let t = (e) => {
                        n(e);
                    };
                    return (
                        o(e).add(t),
                        () => {
                            (o(e).delete(t), 0 === o(e).size && (i.get(e)?.(), i.delete(e), d.delete(e), r.delete(e)));
                        }
                    );
                }, [e]),
                t
            );
        },
    },
);
