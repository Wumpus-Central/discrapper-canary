let i = RegExp("^dev://playground/([-\\w._0-9]+)(/([-\\w._0-9]+))?(\\?[^\\s]*)?$", "i");
n.d(
    t,
    {},
    {
        S: i,
        i: function (e) {
            return i.test(e);
        },
    },
);
