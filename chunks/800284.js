var l = n(989145);
async function r(e, t) {
    if (!(await (0, l.n6)(e, t, "no-store"))) return !1;
    let n = document.createElement("a");
    return (
        (n.href = await (0, l.PK)(e, t, { download: !0 })),
        (n.target = "_blank"),
        (n.rel = "noopener noreferrer"),
        n.click(),
        !0
    );
}
n.d(
    t,
    {},
    {
        B: function (e, t) {
            return async () => {
                if (!(await r(e, t))) throw Error("attachment unavailable");
            };
        },
        c: r,
    },
);
