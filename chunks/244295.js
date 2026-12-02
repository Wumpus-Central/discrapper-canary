var e = t(582128),
    i = t(155718),
    r = t(842209);
t.d(
    s,
    {},
    {
        A: function (n, s, t) {
            let { commands: u, application: c } = r.ZV(n, s, t);
            return {
                application: c,
                commands: e.useMemo(
                    () =>
                        u?.filter(
                            (n) =>
                                !0 !== n.nsfw &&
                                n.options?.find((n) => {
                                    let { type: s } = n;
                                    return s === i.n4.SUB_COMMAND || s === i.n4.SUB_COMMAND_GROUP;
                                }) == null,
                        ),
                    [u],
                ),
            };
        },
    },
);
