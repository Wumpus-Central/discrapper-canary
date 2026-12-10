var e = n(989145);
async function r(t, a) {
    if (!(await (0, e.n6)(t, a, "no-store"))) return !1;
    let n = document.createElement("a");
    return (
        (n.href = await (0, e.PK)(t, a, { download: !0 })),
        (n.target = "_blank"),
        (n.rel = "noopener noreferrer"),
        n.click(),
        !0
    );
}
n.d(
    a,
    {},
    {
        B: function (t, a) {
            return async () => {
                if (!(await r(t, a))) throw Error("attachment unavailable");
            };
        },
        c: r,
    },
);
