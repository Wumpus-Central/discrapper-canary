a.d(t, { A: () => C, q: () => G });
var i = a(582128),
    n = a(598748),
    r = a(540185),
    l = a(164636),
    s = a(793574),
    p = a(382483),
    c = a(385113),
    A = a(734066),
    u = a(253932),
    f = a(287809),
    o = a(403362);
let d = new Set([
    r.x.CLIPS_GALLERY,
    r.x.APPLICATION,
    r.x.FAVORITE_GAMES,
    r.x.PLAYED_GAMES,
    r.x.CURRENT_GAMES,
    r.x.WANT_TO_PLAY_GAMES,
]);
var _ = a(633075),
    h = a(424595),
    E = a(289173),
    I = a(142288),
    L = a(264382),
    S = a(667049),
    w = a(229231);
function G(e) {
    return (0, I.n7)(e.surfaces) && null != e.surfaces[n.m.ADD_WIDGET_PREVIEW];
}
function C() {
    let { includeDeveloperApps: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = u.Q_.useSetting() || e,
        a = (0, l.bG)([f.default], () => f.default.getCurrentUser()),
        n = (0, S.A)(a?.id),
        I = (0, l.bG)([c.A], () => c.A.getAllConfigsByApplication()),
        C = (0, l.bG)([c.A], () => c.A.getFeaturedApplicationIds()),
        P = (0, l.bG)([c.A], () => c.A.getDeveloperApplicationIds()),
        R = (0, A.sw)(),
        b = L.A.useConfig({ location: s.A.USER_PROFILE_MODAL_V2 }).enabled && R;
    return (
        i.useEffect(() => {
            ((0, p.Wq)().catch(() => {}), t && (0, p.i$)().catch(() => {}));
        }, [t]),
        i.useMemo(() => {
            let e = new Set(n.filter((e) => e instanceof _.R).map((e) => e.applicationId)),
                a = new Set(n.map((e) => e.type));
            return w.Zc.filter((e) => d.has(e)).flatMap((i) => {
                switch (i) {
                    case r.x.APPLICATION: {
                        let a = new Set([...C, ...(t ? P : [])]);
                        return Object.values(I)
                            .map((e) => e[0])
                            .filter(o.Vq)
                            .filter((e) => a.has(e.application_id))
                            .filter((t) => !e.has(t.application_id))
                            .filter(G)
                            .map((e) => new _.R({ applicationId: e.application_id }));
                    }
                    case r.x.CLIPS_GALLERY:
                        if (!b || a.has(i)) return [];
                        return new h.kM({ clips: [] });
                    default:
                        if ((0, E.hL)(i)) {
                            if (a.has(i)) return [];
                            return new E.Yy({ type: i, games: [] });
                        }
                        return (0, o.xb)(i);
                }
            });
        }, [t, I, C, P, n, b])
    );
}
