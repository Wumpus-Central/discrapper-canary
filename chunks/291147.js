r.d(
    t,
    {},
    {
        T: function (e, t) {
            if ("" === t) return e;
            let r = t.toLowerCase().replace(/[-_ ]/g, "");
            return e.filter((e) => {
                let { url: t } = e;
                return t.toLowerCase().replace(/[-_]/g, "").includes(r);
            });
        },
        m: "https://media.giphy.com/media/1TOSaJsWtnhe0/giphy.gif",
    },
);
