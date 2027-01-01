var l = n(477900),
    i = n(582128),
    r = n(564218),
    a = n(906304),
    u = n(716594);
let o =
        ".zip,.tar,.tar.gz,.tgz,.tar.bz2,.tar.xz,application/zip,application/gzip,application/x-tar,application/x-bzip2,application/x-xz",
    d = null;
n.d(
    e,
    {},
    {
        iG: async function (t, e) {
            let n,
                l =
                    ((n = e
                        .normalize("NFKD")
                        .replace(/[^a-zA-Z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "")
                        .slice(0, 64)
                        .replace(/-+$/g, "")
                        .toLowerCase()),
                    `${"" === n ? "conjure" : n}.zip`),
                i = await (0, u.cS)(t, l);
            await (0, r.H)(i, l);
        },
        vt: function (t) {
            return (0, a.KN)(t.size);
        },
        wF: function (t) {
            let e = document.createElement("input");
            function n() {
                d === e && (d = null);
            }
            ((e.type = "file"),
                (e.accept = o),
                (d = e),
                e.addEventListener(
                    "change",
                    () => {
                        let l = e.files?.[0] ?? null;
                        (n(), null != l && t(l));
                    },
                    { once: !0 },
                ),
                e.addEventListener("cancel", n, { once: !0 }),
                e.click());
        },
        yN: function (t) {
            let e = i.useRef(null),
                n = i.useCallback(
                    (e) => {
                        let n = e.target.files?.[0] ?? null;
                        ((e.target.value = ""), null != n && t(n));
                    },
                    [t],
                );
            return {
                open: () => e.current?.click(),
                input: (0, l.jsx)("input", {
                    ref: e,
                    type: "file",
                    accept: o,
                    hidden: !0,
                    "aria-hidden": !0,
                    tabIndex: -1,
                    onChange: n,
                }),
            };
        },
    },
);
