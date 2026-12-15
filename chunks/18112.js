var n = t(582128),
    u = t(855986),
    a = t(587895),
    p = t(287809),
    i = t(499466),
    o = t(260498),
    y = t(142050),
    d = t(76341);
t.d(
    l,
    {},
    {
        A: function (e) {
            let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                t = (0, u.bG)([y.A], () => y.A.getStatus(e, l), [e, l]),
                r = (0, u.bG)([a.A], () => a.A.getApplication(e) ?? null, [e]),
                c = t?.type === "ready" ? t.projectId : null,
                s = (0, u.bG)([o.Ay], () => (null != c ? (o.Ay.getProject(c) ?? null) : null), [c]),
                f = (0, u.bG)([p.default], () => p.default.getCurrentUser()?.id ?? null),
                b = (0, i.TW)("useConjureSharedProject", { autoTrackExposure: !1 }),
                g = null == t || (null != c && null == s) || ("info_only" === t.type && b);
            return (
                n.useEffect(() => {
                    g && null != f && (0, d.default)(e, l);
                }, [e, l, g, f]),
                n.useMemo(
                    () =>
                        null == t || "loading" === t.type
                            ? { type: "loading" }
                            : "unavailable" === t.type || "no_access" === t.type || "expired" === t.type
                              ? { type: t.type }
                              : null == r
                                ? { type: "unavailable" }
                                : "info_only" === t.type
                                  ? { type: "info_only", application: r }
                                  : null == s
                                    ? { type: "loading" }
                                    : {
                                          type: "ready",
                                          application: r,
                                          project: s,
                                          canRemix: t.ticketValid || (0, o.H_)(s),
                                      },
                    [t, r, s],
                )
            );
        },
    },
);
