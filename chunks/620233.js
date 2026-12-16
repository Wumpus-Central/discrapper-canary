var i = n(855986),
    r = n(620632),
    a = n(637450),
    s = n(73153),
    l = n(46653),
    o = n(598476),
    d = n(375441),
    c = n(652215);
n.d(
    t,
    {},
    {
        fetchInstallationExperiments: async function (e) {
            let { refresh: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            (null != e && o.A.hasLoaded(e)) ||
                (!t && (o.A.isFetching(d.sz) || o.A.hasLoaded(d.sz))) ||
                (await (async function (e) {
                    let t = o.A.createFetchRequest();
                    s.h.dispatch({ type: "APEX_EXPERIMENTS_FETCH_START", unitId: e, request: t });
                    try {
                        let n = l.default.getInstallationForTracking(),
                            d = await r.Bo.get({
                                url: c.Rsh.APEX_EXPERIMENTS,
                                query: { surface: a.Um.APP },
                                ...(null != n ? { headers: { "X-Installation-ID": n } } : {}),
                                rejectWithError: !1,
                            });
                        if (d?.body != null) {
                            if (!o.A.isCurrentFetch(e, t)) return;
                            let { installation: r, ...a } = d.body;
                            i.Ay.Emitter.batched(() => {
                                ("string" == typeof r &&
                                    r.length > 0 &&
                                    s.h.dispatch({
                                        type: "INSTALLATION_ID",
                                        installation: r,
                                        ...(null != n ? { previousInstallation: n } : {}),
                                    }),
                                    s.h.dispatch({
                                        type: "APEX_EXPERIMENTS_FETCH_SUCCESS",
                                        unitId: e,
                                        request: t,
                                        experiments: a,
                                    }));
                            });
                        } else s.h.dispatch({ type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: e, request: t });
                    } catch (n) {
                        s.h.dispatch({ type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: e, request: t });
                    }
                })(d.sz));
        },
        s: async function (e) {
            try {
                let t = (
                    await r.Bo.get({ url: c.Rsh.APEX_EXPERIMENTS_METADATA, query: { surface: e }, rejectWithError: !0 })
                ).body.experiments.map((e) => ({
                    id: e.id,
                    name: e.name,
                    title: e.title,
                    revision: e.revision,
                    unitType: e.unit_type,
                    variants: e.variants.map((e) => ({ id: e.id, label: e.label, type: e.type })),
                }));
                s.h.dispatch({ type: "APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS", experiments: t });
            } catch (e) {
                (s.h.dispatch({ type: "APEX_EXPERIMENTS_METADATA_FETCH_FAILURE" }), console.log(e));
            }
        },
    },
);
