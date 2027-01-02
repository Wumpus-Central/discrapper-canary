var l = n(688954),
    i = n(141227),
    r = n(215380),
    a = n(146587);
class u extends Error {
    status;
    constructor(t) {
        (super(`export failed (${t})`), (this.status = t));
    }
}
class o extends Error {
    status;
    constructor(t) {
        (super(`import failed (${t})`), (this.status = t));
    }
}
n.d(
    e,
    {},
    {
        TX: function (t) {
            let e = t instanceof o ? t.status : null;
            return 409 === e
                ? a.intl.string(r.default.I94Q7H)
                : 400 === e
                  ? a.intl.string(r.default.ZXWxwN)
                  : a.intl.string(r.default["Q+l4Hv"]);
        },
        cS: async function (t, e) {
            let n = await (0, l.h)(t, "/agent/export", { query: { name: e } });
            if (!n.ok) throw new u(n.status);
            return await n.blob();
        },
        hs: async function (t, e, n) {
            let u = await (0, l.h)(t, "/agent/import", {
                method: "POST",
                headers: { "content-type": "application/octet-stream" },
                body: e,
            });
            if (!u.ok) throw new o(u.status);
            await (0, i.KA)(t, a.intl.formatToPlainString(r.default["aiu+vS"], { fileName: n }));
        },
        xE: u,
    },
);
