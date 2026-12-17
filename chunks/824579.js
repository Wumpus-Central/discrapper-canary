let r = { resolve: (e) => {} },
    l = new Promise((e, t) => {
        r.resolve = e;
    });
n.d(
    t,
    {},
    {
        K: function () {
            r.resolve(null);
        },
        t: function (e) {
            l.then(() => {
                e();
            });
        },
    },
);
