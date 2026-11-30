var o = r(826059),
    p = r(46054);
r.d(
    e,
    {},
    {
        f: function (t) {
            let e = p.A.parsePollToAST(t, !0);
            return (
                (0, o.mm)(e, (t) => {
                    "timestamp" === t.type
                        ? (t.content = t.formatted)
                        : "emoji" === t.type && "string" == typeof t.surrogate && (t.content = t.surrogate);
                }),
                (0, o.$)(e)
            );
        },
    },
);
