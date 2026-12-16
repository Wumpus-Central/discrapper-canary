t.d(l, { A: () => d });
var n = t(582128),
    a = t(855986),
    u = t(587895),
    p = t(287809),
    i = t(499466),
    o = t(260498),
    r = t(142050),
    y = t(76341);
function d(e) {
    let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        t = (0, a.bG)([r.A], () => r.A.getStatus(e, l), [e, l]),
        d = (0, a.bG)([u.A], () => u.A.getApplication(e) ?? null, [e]),
        s = t?.type === "ready" ? t.projectId : null,
        c = (0, a.bG)([o.Ay], () => (null != s ? (o.Ay.getProject(s) ?? null) : null), [s]),
        f = (0, a.bG)([p.default], () => p.default.getCurrentUser()?.id ?? null),
        g = (0, i.TW)("useConjureSharedProject", { autoTrackExposure: !1 }),
        h = null == t || (null != s && null == c) || ("info_only" === t.type && g);
    return (
        n.useEffect(() => {
            h && null != f && (0, y.default)(e, l);
        }, [e, l, h, f]),
        n.useMemo(
            () =>
                null == t || "loading" === t.type
                    ? { type: "loading" }
                    : "unavailable" === t.type || "no_access" === t.type || "expired" === t.type
                      ? { type: t.type }
                      : null == d
                        ? { type: "unavailable" }
                        : "info_only" === t.type
                          ? { type: "info_only", application: d }
                          : null == c
                            ? { type: "loading" }
                            : {
                                  type: "ready",
                                  application:
                                      c.name.length > 0 &&
                                      (c.supported_surfaces?.length ?? 0) === 0 &&
                                      d.name !== c.name
                                          ? d.set("name", c.name)
                                          : d,
                                  project: c,
                                  canRemix: t.ticketValid || (0, o.H_)(c),
                              },
            [t, d, c],
        )
    );
}
