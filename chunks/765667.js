let i = null;
n.d(
    t,
    {},
    {
        C: function (e) {
            i = e;
        },
        a: function () {
            let e = i;
            return ((i = null), e);
        },
    },
);
