var n = l(989145);
async function r(e, t) {
    if (!(await (0, n.n6)(e, t, "no-store"))) return !1;
    let l = document.createElement("a");
    return (
        (l.href = await (0, n.PK)(e, t, { download: !0 })),
        (l.target = "_blank"),
        (l.rel = "noopener noreferrer"),
        l.click(),
        !0
    );
}
l.d(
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
