n.d(e, { A: () => m });
var l,
    i = n(477900),
    r = n(582128),
    a = n(991690),
    s = n(890497),
    u = n(486020),
    o =
        (((l = {})[(l.REQUIRES_BOT = 1)] = "REQUIRES_BOT"),
        (l[(l.SURFACE_NOT_SUPPORTED = 2)] = "SURFACE_NOT_SUPPORTED"),
        l),
    d = n(146587),
    p = n(970953);
n(321073);
var c = n(627363),
    E = n(855986),
    A = n(927813),
    g = n(403362),
    f = n(587895),
    U = n(652215);
let _ = (0, E.UT)(f.A, {
    getQueryId: U.fic.GUILD_EMBEDDED_APPLICATIONS,
    failureStaleAfter: A.A.Seconds.MINUTE,
    get: (t, e) => {
        let n = f.A.getGuildEmbeddedApplications(e ?? void 0, t);
        return null == n
            ? null
            : n
                  .map((t) => {
                      let { applicationId: e, status: n } = t,
                          l = f.A.getApplication(e);
                      return null != l ? { application: l, status: n } : null;
                  })
                  .filter(g.Vq);
    },
    load: async (t, e, n) => {
        null != e && (await c.Ay.getEmbeddedApplicationsForGuild(e, t, n));
    },
});
function h(t, e) {
    return t.status.supported !== e.status.supported
        ? t.status.supported
            ? -1
            : 1
        : t.application.name.localeCompare(e.application.name);
}
function m(t) {
    let {
            surface: e = a.U.APP_CHANNEL,
            label: n = d.intl.string(d.t.oYTLIL),
            description: l,
            guildId: E,
            channelId: A,
            selectedApplicationId: g,
            onChange: f,
            disabled: U,
            helperText: m,
        } = t,
        R = e === a.U.VOICE_CHANNEL,
        {
            options: T,
            isLoading: I,
            hasNoApplications: N,
        } = (function (t, e, n, l) {
            let i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
                { data: a, isLoading: s } = (function (t, e, n) {
                    let l = _(t, e, n),
                        { data: i, error: a, isLoading: s, refetch: u } = l,
                        o = r.useRef(!1);
                    return (
                        r.useEffect(() => {
                            null != i ? (o.current = !0) : o.current && !s && null == a && ((o.current = !1), u());
                        }, [i, s, a, u]),
                        l
                    );
                })(l, i ? void 0 : t, e),
                { data: u, isLoading: o } = (0, c.YY)(n, !0);
            return {
                options: r.useMemo(() => {
                    let t = [...(a ?? [])];
                    return (
                        null == u ||
                            t.some((t) => {
                                let { application: e } = t;
                                return e.id === u.id;
                            }) ||
                            t.push({ application: u, status: { supported: !0 } }),
                        t.sort(h)
                    );
                }, [a, u]),
                selectedApplication: u,
                isLoading: s || o,
                hasNoApplications: a?.length === 0,
            };
        })(E, A, g, e, U),
        S = !R && N,
        C = r.useMemo(() => {
            let t = T.map((t) => {
                let { application: n, status: l } = t,
                    i = u.Ay.getApplicationIconURL({ ...n, size: 24 });
                return {
                    id: n.id,
                    label: n.name,
                    value: n.id,
                    description: (function (t, e) {
                        if (!t.supported)
                            switch (t.reason) {
                                case o.REQUIRES_BOT:
                                    return d.intl.string(d.t.V4y5nG);
                                case o.SURFACE_NOT_SUPPORTED:
                                    return d.intl.string(e === a.U.VOICE_CHANNEL ? p.default["13FYwI"] : d.t["iUWcU/"]);
                                default:
                                    return d.intl.string(d.t.GZa4J0);
                            }
                    })(l, e),
                    disabled: !l.supported,
                    leading: null != i ? { type: "image", src: i } : void 0,
                };
            });
            return R ? [...t, { id: "none", label: d.intl.string(p.default.KEB4Rm), value: "" }] : t;
        }, [T, R, e]);
    return (0, i.jsx)(s.Z, {
        selectionMode: "single",
        label: n,
        description: l,
        options: C,
        placeholder: S ? d.intl.string(d.t.MlQm3T) : d.intl.string(d.t.F2FMFR),
        value: g ?? (R ? "" : null),
        onSelectionChange: (t) => f("" === t ? null : t),
        matchSorterOptions: {
            keys: ["label"],
            sorter: (t) =>
                t.sort((t, e) => {
                    let n = !t.item.disabled;
                    return n !== !e.item.disabled ? (n ? -1 : 1) : e.rank - t.rank;
                }),
        },
        loading: I,
        disabled: U || S,
        helperText: m,
        fullWidth: !0,
    });
}
