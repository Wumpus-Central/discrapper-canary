let i = { resolve: (e) => {} },
    r = new Promise((e, t) => {
        i.resolve = e;
    });
n.d(
    t,
    {},
    {
        K: function () {
            i.resolve(null);
        },
        t: function (e) {
            r.then(() => {
                e();
            });
        },
    },
);
