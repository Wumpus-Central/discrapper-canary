var n = t(582128),
    u = t(855986),
    a = t(587895),
    p = t(287809),
    i = t(260498),
    y = t(142050),
    d = t(554913);
t.d(
    e,
    {},
    {
        A: function (l) {
            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                t = (0, u.bG)([y.A], () => y.A.getStatus(l, e), [l, e]),
                o = (0, u.bG)([a.A], () => a.A.getApplication(l) ?? null, [l]),
                c = t?.type === "ready" ? t.projectId : null,
                r = (0, u.bG)([i.Ay], () => (null != c ? (i.Ay.getProject(c) ?? null) : null), [c]),
                s = (0, u.bG)([p.default], () => p.default.getCurrentUser()?.id ?? null),
                b = null == t || (null != c && null == r);
            return (
                n.useEffect(() => {
                    b && null != s && (0, d.default)(l, e);
                }, [l, e, b, s]),
                n.useMemo(
                    () =>
                        null == t || "loading" === t.type
                            ? { type: "loading" }
                            : "unavailable" === t.type || "no_access" === t.type || "expired" === t.type
                              ? { type: t.type }
                              : null == o
                                ? { type: "unavailable" }
                                : "info_only" === t.type
                                  ? { type: "info_only", application: o }
                                  : null == r
                                    ? { type: "loading" }
                                    : {
                                          type: "ready",
                                          application: o,
                                          project: r,
                                          canRemix: t.ticketValid || (0, i.H_)(r),
                                      },
                    [t, o, r],
                )
            );
        },
    },
);
