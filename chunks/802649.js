let n;
r.d(t, { Tw: () => d, Bi: () => c, X1: () => f });
var i = r(811390),
    a = r(922446),
    o = r(582128);
let s = !!("u" > typeof window && window.document && window.document.createElement),
    l = new Map();
"u" > typeof FinalizationRegistry &&
    (n = new FinalizationRegistry((e) => {
        l.delete(e);
    }));
let u = new WeakMap();
function c(e) {
    let [t, r] = (0, o.useState)(e),
        c = (0, o.useRef)(null),
        d = (0, a.Cc)(t),
        f = (0, o.useRef)(null),
        h = u.get(f);
    if ((n && h !== d && (null != h && n.unregister(f), n.register(f, d, f), u.set(f, d)), s)) {
        let e = l.get(d);
        e && !e.includes(c) ? e.push(c) : l.set(d, [c]);
    }
    return (
        (0, i.N)(
            () => () => {
                (n && (n.unregister(f), u.delete(f)), l.delete(d));
            },
            [d],
        ),
        (0, o.useEffect)(() => {
            let e = c.current;
            return (
                e && r(e),
                () => {
                    e && (c.current = null);
                }
            );
        }),
        d
    );
}
function d(e, t) {
    if (e === t) return e;
    let r = l.get(e);
    if (r) return (r.forEach((e) => (e.current = t)), t);
    let n = l.get(t);
    return n ? (n.forEach((t) => (t.current = e)), e) : t;
}
function f() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = c(),
        [r, n] = (function (e) {
            let [t, r] = (0, o.useState)(e),
                n = (0, o.useRef)(t),
                a = (0, o.useRef)(null),
                s = (0, o.useRef)(() => {
                    if (!a.current) return;
                    let e = a.current.next();
                    if (e.done) {
                        a.current = null;
                        return;
                    }
                    n.current === e.value ? s.current() : r(e.value);
                });
            return (
                (0, i.N)(() => {
                    ((n.current = t), a.current && s.current());
                }),
                [
                    t,
                    (0, o.useCallback)(
                        (e) => {
                            ((a.current = e(n.current)), s.current());
                        },
                        [s],
                    ),
                ]
            );
        })(t),
        a = (0, o.useCallback)(() => {
            n(function* () {
                (yield t, yield document.getElementById(t) ? t : void 0);
            });
        }, [t, n]);
    return ((0, i.N)(a, [t, a, ...e]), r);
}
