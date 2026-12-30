var i = n(688954),
    a = n(141227),
    l = n(215380),
    r = n(146587);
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
                ? r.intl.string(l.default.I94Q7H)
                : 400 === e
                  ? r.intl.string(l.default.ZXWxwN)
                  : r.intl.string(l.default["Q+l4Hv"]);
        },
        cS: async function (t, e) {
            let n = await (0, i.h)(t, "/agent/export", { query: { name: e } });
            if (!n.ok) throw new u(n.status);
            return await n.blob();
        },
        hs: async function (t, e, n) {
            let u = await (0, i.h)(t, "/agent/import", {
                method: "POST",
                headers: { "content-type": "application/octet-stream" },
                body: e,
            });
            if (!u.ok) throw new o(u.status);
            await (0, a.KA)(t, r.intl.formatToPlainString(l.default["aiu+vS"], { fileName: n }));
        },
        xE: u,
    },
);
