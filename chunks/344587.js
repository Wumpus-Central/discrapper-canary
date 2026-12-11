var r = n(582128),
    l = n(218394);
n.d(
    t,
    {},
    {
        Q: function (e) {
            let [t, n] = r.useState(e),
                [a, i] = r.useState("idle"),
                [s, o] = r.useState(e),
                u = (0, l.j)();
            return (
                s !== e
                    ? (o(e), i(u && e !== t ? "exit" : "idle"), u || n(e))
                    : u || ("idle" === a && t === s) || (n(s), i("idle")),
                r.useEffect(() => {
                    if ("exit" !== a) return;
                    let e = setTimeout(() => {
                        (n(s), i("enter"));
                    }, 150);
                    return () => clearTimeout(e);
                }, [a, s]),
                r.useEffect(() => {
                    if ("enter" !== a) return;
                    let e = 0,
                        t = requestAnimationFrame(() => {
                            e = requestAnimationFrame(() => i("idle"));
                        });
                    return () => {
                        (cancelAnimationFrame(t), cancelAnimationFrame(e));
                    };
                }, [a]),
                { text: t, phase: a }
            );
        },
    },
);
