var i = n(582128),
    l = n(858899),
    r = n(957565),
    s = n(927813),
    a = n(907878),
    o = n(792996);
n.d(
    t,
    {},
    {
        A: function (e, t, n, u) {
            let d = i.useRef(null),
                [c, _] = i.useState(!1);
            return {
                handleCopyServerIp: i.useCallback(
                    () => (
                        null != d.current && clearTimeout(d.current),
                        (0, a.ed)(e, t, n),
                        (0, r.C)(u ?? ""),
                        (0, l.P0)({ text: o.intl.string(o.t["+5kSoW"]), variant: "success" }),
                        _(!0),
                        (d.current = setTimeout(() => {
                            _(!1);
                        }, 2 * s.A.Millis.SECOND)),
                        () => {
                            null != d.current && clearTimeout(d.current);
                        }
                    ),
                    [e, t, n, u],
                ),
                animateCopyIcon: c,
            };
        },
    },
);
