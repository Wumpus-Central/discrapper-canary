r.d(
    t,
    {},
    {
        I: function (e) {
            return e.replace(/\\([\\`*_[\]<>])/g, "$1").replace(/@\u200b/g, "@");
        },
    },
);
