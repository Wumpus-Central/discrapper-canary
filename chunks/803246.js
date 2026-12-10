var i = n(582128),
    l = n(60587);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = i.useRef(!1);
            i.useLayoutEffect(() => {
                !n.current && e && ((n.current = !0), t());
            }, [e, t]);
        },
        I: function (e) {
            return e?.source != null && e.source !== l.t.INITIAL_FOCUS;
        },
    },
);
