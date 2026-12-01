var n = r(862615),
    i = r(518206),
    a = r(478793),
    o = r(809297),
    s = r(928292);
r.d(
    t,
    {},
    {
        l: function (e) {
            if (!e.isConnected) return;
            let t = (0, o.TW)(e);
            if ("virtual" === (0, a.ME)()) {
                let r = (0, i.bq)(t);
                (0, s.v)(() => {
                    let a = (0, i.bq)(t);
                    (a === r || a === t.body) && e.isConnected && (0, n.e)(e);
                });
            } else (0, n.e)(e);
        },
    },
);
