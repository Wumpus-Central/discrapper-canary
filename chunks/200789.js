var r = n(582128),
    t = n(855986),
    c = n(260498),
    l = n(385081);
n.d(
    e,
    {},
    {
        r: function (u) {
            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "unknown",
                n = (0, t.bG)([c.Ay], () => null != u && null != c.Ay.getProject(u), [u]),
                s = r.useRef(null);
            return (
                r.useEffect(() => {
                    null != u && n && s.current !== u && ((s.current = u), (0, l.wQ)(u, e));
                }, [u, e, n]),
                r.useCallback((u) => s.current === u, [])
            );
        },
    },
);
