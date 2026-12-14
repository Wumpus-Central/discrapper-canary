s.d(
    l,
    {},
    {
        h: function (e, l, s, a) {
            return ["step-0", "step-1", "step-2"].map((i, t) => {
                let n;
                return (
                    (n = a === t ? "failed" : t < l ? "done" : t === l ? "active" : "pending"),
                    { id: i, label: e[t], detail: t === l || a === t ? s : void 0, status: n }
                );
            });
        },
    },
);
