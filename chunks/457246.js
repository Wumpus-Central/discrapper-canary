var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(477782),
    a = t(534963),
    o = t(470710),
    c = t(717518),
    u = t(146587);
t.d(
    n,
    {},
    {
        f: function (e) {
            let n = (0, s.bG)([o.A], () => o.A.getCall(e), [e]),
                t = (0, s.bG)([c.A], () => c.A.getRegions(null));
            l.useEffect(() => {
                null == t && a.A.fetchRegions(null);
            }, [t]);
            let d = l.useMemo(
                    () =>
                        null != n && n.regionUpdated && null != t && null != n.region
                            ? (t.find((e) => {
                                  let { id: t } = e;
                                  return t === n.region;
                              }) ?? { name: n.region, id: n.region })
                            : { id: "automatic", name: u.intl.string(u.t.JEmsap) },
                    [n, t],
                ),
                A = l.useCallback(
                    (e) => {
                        null != n && a.A.changeCallRegion(n.channelId, e.id);
                    },
                    [n],
                ),
                h = l.useMemo(
                    () =>
                        null == t || 0 === t.length
                            ? null
                            : t.map((e) => {
                                  let { id: n, name: t } = e;
                                  return (0, i.jsx)(
                                      r.iD,
                                      {
                                          id: `region-${n}`,
                                          group: "region-select",
                                          label: t,
                                          checked: n === d.id,
                                          action: () => A(e),
                                      },
                                      `region-${n}`,
                                  );
                              }),
                    [t, d, A],
                );
            return (0, i.jsx)(r.Dr, {
                id: "region-select",
                label: u.intl.string(u.t.w8gMqh),
                subtext: d.name,
                children: h,
            });
        },
    },
);
