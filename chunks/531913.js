var i = n(582128),
    r = n(90947),
    a = n(855986),
    s = n(549699),
    l = n(29496),
    o = n(201718),
    d = n(339580),
    u = n(773669),
    c = n(403362),
    _ = n(352003);
let E = [];
n.d(
    t,
    {},
    {
        A: function (e, t) {
            (0, o.P)(e);
            let n = (0, a.bG)([d.A], () => d.A.getUserIdentityByApplication(e, t)),
                f = (0, a.bG)([u.default], () => u.default.locale),
                A = i.useMemo(() => [t], [t]),
                [h] = (0, _.A)(A),
                I = i.useMemo(() => (0, r.VG)(n?.profile ?? void 0), [n?.profile]),
                p = (0, a.bG)([d.A], () => d.A.getFetchState(e) !== d.e.FETCHED),
                m = (0, a.bG)([l.A], () => l.A.getAssets(t)),
                g = i.useMemo(() => Object.values(m ?? {}).filter(c.Vq), [m]),
                T = i.useCallback((e) => (0, s.Q)(t, e, e.metadata.width), [t]);
            return {
                locale: f,
                surfaceConfigs: h?.surfaces ?? {},
                isLoading: p,
                hasIdentity: null != n,
                resolutionContext: { data: I, applicationAssets: g, getApplicationAssetUrl: T, localizedStrings: E },
            };
        },
    },
);
