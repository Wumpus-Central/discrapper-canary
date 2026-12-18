r.d(
    t,
    {},
    {
        Y: function (e, t, r) {
            let s = { ...e };
            for (let e of t) s[e] ??= r;
            return Object.fromEntries(
                Object.entries(s)
                    .sort((e, t) => t[1] - e[1])
                    .slice(0, 2048),
            );
        },
    },
);
