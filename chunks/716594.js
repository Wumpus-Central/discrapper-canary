var i = e(688954),
    n = e(947275),
    r = e(258576),
    l = e(146587);
class s extends Error {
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
e.d(
    a,
    {},
    {
        TX: function (t) {
            let a = t instanceof o ? t.status : null;
            return 409 === a
                ? l.intl.string(r.default.I94Q7H)
                : 400 === a
                  ? l.intl.string(r.default.ZXWxwN)
                  : l.intl.string(r.default["Q+l4Hv"]);
        },
        cS: async function (t, a) {
            let e = await (0, i.h)(t, "/agent/export", { query: { name: a } });
            if (!e.ok) throw new s(e.status);
            return await e.blob();
        },
        hs: async function (t, a, e) {
            let s = await (0, i.h)(t, "/agent/import", {
                method: "POST",
                headers: { "content-type": "application/octet-stream" },
                body: a,
            });
            if (!s.ok) throw new o(s.status);
            await (0, n.KA)(t, l.intl.formatToPlainString(r.default["aiu+vS"], { fileName: e }));
        },
        xE: s,
    },
);
