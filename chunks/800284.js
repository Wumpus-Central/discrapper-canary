var a = r(989145);
async function n(e, t) {
    if (!(await (0, a.n6)(e, t, "no-store"))) return !1;
    let r = document.createElement("a");
    return (
        (r.href = await (0, a.PK)(e, t, { download: !0 })),
        (r.target = "_blank"),
        (r.rel = "noopener noreferrer"),
        r.click(),
        !0
    );
}
r.d(
    t,
    {},
    {
        B: function (e, t) {
            return async () => {
                if (!(await n(e, t))) throw Error("attachment unavailable");
            };
        },
        c: n,
    },
);
