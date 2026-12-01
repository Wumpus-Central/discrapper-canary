var n = r(829904),
    i = r(582128);
r.d(
    t,
    {},
    {
        w: function (e, t) {
            let r = (0, i.useRef)(!0),
                a = (0, i.useRef)(null),
                o = (0, n.J)(e);
            ((0, i.useEffect)(
                () => (
                    (r.current = !0),
                    () => {
                        r.current = !1;
                    }
                ),
                [],
            ),
                (0, i.useEffect)(() => {
                    let e = a.current;
                    (r.current ? (r.current = !1) : (!e || t.some((t, r) => !Object.is(t, e[r]))) && o(),
                        (a.current = t));
                }, t));
        },
    },
);
