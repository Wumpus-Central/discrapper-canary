var u = e(582128),
    t = e(855986),
    a = e(587895),
    i = e(287809),
    d = e(499466),
    r = e(260498),
    p = e(142050),
    c = e(76341);
e.d(
    n,
    {},
    {
        A: function (l) {
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                e = (0, t.bG)([p.A], () => p.A.getStatus(l, n), [l, n]),
                o = (0, t.bG)([a.A], () => a.A.getApplication(l) ?? null, [l]),
                s = e?.type === "ready" ? e.projectId : null,
                y = (0, t.bG)([r.Ay], () => (null != s ? (r.Ay.getProject(s) ?? null) : null), [s]),
                A = (0, t.bG)([i.default], () => i.default.getCurrentUser()?.id ?? null),
                h = (0, d.TW)("useConjureSharedProject", { autoTrackExposure: !1 }),
                g = null == e || (null != s && null == y) || ("info_only" === e.type && h);
            return (
                u.useEffect(() => {
                    g && null != A && (0, c.default)(l, n);
                }, [l, n, g, A]),
                u.useMemo(
                    () =>
                        null == e || "loading" === e.type
                            ? { type: "loading" }
                            : "unavailable" === e.type || "no_access" === e.type || "expired" === e.type
                              ? { type: e.type }
                              : null == o
                                ? { type: "unavailable" }
                                : "info_only" === e.type
                                  ? { type: "info_only", application: o }
                                  : null == y
                                    ? { type: "loading" }
                                    : {
                                          type: "ready",
                                          application: o,
                                          project: y,
                                          canRemix: e.ticketValid || (0, r.H_)(y),
                                      },
                    [e, o, y],
                )
            );
        },
    },
);
