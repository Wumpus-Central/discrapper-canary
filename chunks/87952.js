var n = a(582128),
    l = a(708146),
    r = a(558740);
a.d(
    t,
    {},
    {
        A: function () {
            let [e, t] = n.useState(null);
            return (
                n.useEffect(() => {
                    (0, r.Cv)()
                        .then((e) => t(e))
                        .catch((e) => {
                            l.r.report({ site: "stripe_load" }, e);
                        });
                }, []),
                e
            );
        },
    },
);
