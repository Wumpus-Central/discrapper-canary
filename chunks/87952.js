var l = a(582128),
    n = a(708146),
    r = a(558740);
a.d(
    t,
    {},
    {
        A: function () {
            let [e, t] = l.useState(null);
            return (
                l.useEffect(() => {
                    (0, r.Cv)()
                        .then((e) => t(e))
                        .catch((e) => {
                            n.r.report({ site: "stripe_load" }, e);
                        });
                }, []),
                e
            );
        },
    },
);
