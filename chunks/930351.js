var r = n(855986),
    l = n(873298),
    i = n(217366),
    a = n(371311);
n.d(
    t,
    {},
    {
        Rp: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "all",
                t = (0, a.r)();
            return (0, r.cf)(
                [i.Ay],
                () =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "all",
                            n = 0,
                            r = null;
                        for (let l of e)
                            ("all" === t || ("projects" === t ? null != l.projectId : l.projectId === t)) &&
                                (l.mentions <= 0 || ((n += l.mentions), (r ??= l.id)));
                        return { count: n, firstThreadId: r };
                    })(
                        (function () {
                            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, a.G)(),
                                t =
                                    arguments.length > 1 && void 0 !== arguments[1]
                                        ? arguments[1]
                                        : (e) => i.Ay.getMentionCount(e);
                            return Object.values(e)
                                .filter((e) => {
                                    let { type: t } = e;
                                    return t === l.Ip.REFERENCE_ORIGINAL;
                                })
                                .map((e) => {
                                    let { id: n, parentId: r } = e;
                                    return { id: n, projectId: r, mentions: t(n) };
                                });
                        })(t, (e) => i.Ay.getMentionCount(e)),
                        e,
                    ),
                [t, e],
            );
        },
    },
);
