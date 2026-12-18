var l = t(582128),
    n = t(708146),
    r = t(558740);
t.d(
    a,
    {},
    {
        A: function () {
            let [e, a] = l.useState(null);
            return (
                l.useEffect(() => {
                    (0, r.Cv)()
                        .then((e) => a(e))
                        .catch((e) => {
                            n.r.report({ site: "stripe_load" }, e);
                        });
                }, []),
                e
            );
        },
    },
);
