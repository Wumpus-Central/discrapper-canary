n(321073);
var i = n(731738),
    r = n(913379),
    a = n(434561);
n.d(
    t,
    {},
    {
        E: function (e, t) {
            try {
                let n = [`reason:${e}`];
                ("unknown" === e && n.push(`error_kind:${(0, a.M)(t)}`),
                    r.A.increment({ name: i.K.DISCOVER_FETCH_FAILED, tags: n }));
            } catch {}
        },
    },
);
