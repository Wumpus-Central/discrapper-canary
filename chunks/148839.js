var i = n(582128);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = i.useRef(e);
            return (
                i.useInsertionEffect(() => {
                    t.current = e;
                }),
                i.useCallback(function () {
                    for (var e = arguments.length, n = Array(e), i = 0; i < e; i++) n[i] = arguments[i];
                    return t.current(...n);
                }, [])
            );
        },
    },
);
