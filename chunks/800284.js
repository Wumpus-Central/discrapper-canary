var l = n(582128),
    r = n(989145);
async function i(e, t) {
    if (!(await (0, r.n6)(e, t, "no-store"))) return !1;
    let n = document.createElement("a");
    return (
        (n.href = await (0, r.PK)(e, t, { download: !0 })),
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
        B0: function (e, t) {
            return async () => {
                if (!(await i(e, t))) throw Error("attachment unavailable");
            };
        },
        BI: function (e, t, n) {
            return l.useCallback(async () => {
                try {
                    (await i(e, t)) || n(t);
                } catch {}
            }, [e, t, n]);
        },
    },
);
