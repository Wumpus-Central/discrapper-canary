let i = RegExp("^dev://devtools/([-\\w._0-9]+)(/([-\\w._0-9]+))?$", "i");
n.d(
    t,
    {},
    {
        AG: function (e) {
            let t = e.match(i);
            return null == t || null == t[1] ? null : t[1];
        },
        my: function (e) {
            return i.test(e);
        },
        uJ: function (e) {
            let t = e.match(i);
            return null == t ? null : (t[3] ?? null);
        },
    },
);
