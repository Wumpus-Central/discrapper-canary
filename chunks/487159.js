a.d(
    e,
    {},
    {
        h: function (s, e, a, l) {
            return ["step-0", "step-1", "step-2"].map((t, i) => {
                let c;
                return (
                    (c = l === i ? "failed" : i < e ? "done" : i === e ? "active" : "pending"),
                    { id: t, label: s[i], detail: i === e || l === i ? a : void 0, status: c }
                );
            });
        },
    },
);
