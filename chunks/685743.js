var r = n(582128),
    u = n(858899),
    l = n(957565),
    a = n(927813),
    i = n(907878),
    s = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t, n, c) {
            let d = r.useRef(null),
                [o, p] = r.useState(!1);
            return {
                handleCopyServerIp: r.useCallback(
                    () => (
                        null != d.current && clearTimeout(d.current),
                        (0, i.ed)(e, t, n),
                        (0, l.C)(c ?? ""),
                        (0, u.P0)({ text: s.intl.string(s.t["+5kSoW"]), variant: "success" }),
                        p(!0),
                        (d.current = setTimeout(() => {
                            p(!1);
                        }, 2 * a.A.Millis.SECOND)),
                        () => {
                            null != d.current && clearTimeout(d.current);
                        }
                    ),
                    [e, t, n, c],
                ),
                animateCopyIcon: o,
            };
        },
    },
);
