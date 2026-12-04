var l = n(582128),
    s = n(90947),
    a = n(855986),
    i = n(549699),
    r = n(29496),
    o = n(201718),
    c = n(339580),
    u = n(773669),
    d = n(403362),
    m = n(352003);
let h = [];
n.d(
    t,
    {},
    {
        A: function (e, t) {
            (0, o.P)(e);
            let n = (0, a.bG)([c.A], () => c.A.getUserIdentityByApplication(e, t)),
                x = (0, a.bG)([u.default], () => u.default.locale),
                p = l.useMemo(() => [t], [t]),
                [j] = (0, m.A)(p),
                g = l.useMemo(() => (0, s.VG)(n?.profile ?? void 0), [n?.profile]),
                f = (0, a.bG)([c.A], () => c.A.getFetchState(e) !== c.e.FETCHED),
                v = (0, a.bG)([r.A], () => r.A.getAssets(t)),
                N = l.useMemo(() => Object.values(v ?? {}).filter(d.Vq), [v]),
                I = l.useCallback((e) => (0, i.Q)(t, e, e.metadata.width), [t]);
            return {
                locale: x,
                surfaceConfigs: j?.surfaces ?? {},
                isLoading: f,
                hasIdentity: null != n,
                resolutionContext: { data: g, applicationAssets: N, getApplicationAssetUrl: I, localizedStrings: h },
            };
        },
    },
);
