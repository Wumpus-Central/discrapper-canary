var n = t(989145);
async function a(e, l) {
    if (!(await (0, n.n6)(e, l, "no-store"))) return !1;
    let t = document.createElement("a");
    return (
        (t.href = await (0, n.PK)(e, l, { download: !0 })),
        (t.target = "_blank"),
        (t.rel = "noopener noreferrer"),
        t.click(),
        !0
    );
}
t.d(
    l,
    {},
    {
        B: function (e, l) {
            return async () => {
                if (!(await a(e, l))) throw Error("attachment unavailable");
            };
        },
        c: a,
    },
);
