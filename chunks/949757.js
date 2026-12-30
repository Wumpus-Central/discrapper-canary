var i = n(477900),
    a = n(582128),
    l = n(564218),
    r = n(666476),
    u = n(716594),
    o = n(215380),
    s = n(146587);
n.d(
    e,
    {},
    {
        iG: async function (t, e) {
            let n,
                i =
                    ((n = e
                        .normalize("NFKD")
                        .replace(/[^a-zA-Z0-9]+/g, "-")
                        .replace(/^-+|-+$/g, "")
                        .slice(0, 64)
                        .replace(/-+$/g, "")
                        .toLowerCase()),
                    `${"" === n ? "conjure" : n}.zip`),
                a = await (0, u.cS)(t, i);
            await (0, l.H)(a, i);
        },
        vt: function (t) {
            let e = "" === t.type ? "application/octet-stream" : t.type;
            return (0, r.Oq)(t.size, e)
                ? null
                : s.intl.formatToPlainString(o.default.ThxcOX, { size: (0, r.sM)((0, r.Ju)(e)) });
        },
        yN: function (t) {
            let e = a.useRef(null),
                n = a.useCallback(
                    (e) => {
                        let n = e.target.files?.[0] ?? null;
                        ((e.target.value = ""), null != n && t(n));
                    },
                    [t],
                );
            return {
                open: () => e.current?.click(),
                input: (0, i.jsx)("input", {
                    ref: e,
                    type: "file",
                    accept: ".zip,.tar,.tar.gz,.tgz,.tar.bz2,.tar.xz,application/zip,application/gzip,application/x-tar,application/x-bzip2,application/x-xz",
                    hidden: !0,
                    "aria-hidden": !0,
                    tabIndex: -1,
                    onChange: n,
                }),
            };
        },
    },
);
