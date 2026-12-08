var t = e(989145);
async function n(r, a) {
    if (!(await (0, t.n6)(r, a, "no-store"))) return !1;
    let e = document.createElement("a");
    return (
        (e.href = await (0, t.PK)(r, a, { download: !0 })),
        (e.target = "_blank"),
        (e.rel = "noopener noreferrer"),
        e.click(),
        !0
    );
}
e.d(
    a,
    {},
    {
        B: function (r, a) {
            return async () => {
                if (!(await n(r, a))) throw Error("attachment unavailable");
            };
        },
        c: n,
    },
);
