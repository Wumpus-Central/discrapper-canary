a.d(t, { A: () => T, q: () => S });
var i = a(582128),
    n = a(598748),
    r = a(540185),
    l = a(164636),
    s = a(793574),
    c = a(382483),
    p = a(385113),
    u = a(734066),
    A = a(253932),
    f = a(287809),
    _ = a(403362);
let o = new Set([
    r.x.CLIPS_GALLERY,
    r.x.APPLICATION,
    r.x.FAVORITE_GAMES,
    r.x.PLAYED_GAMES,
    r.x.CURRENT_GAMES,
    r.x.WANT_TO_PLAY_GAMES,
]);
var d = a(633075),
    E = a(424595),
    I = a(289173),
    h = a(264382),
    G = a(667049),
    L = a(229231);
function S(e) {
    return (
        null != e.surfaces[n.m.WIDGET_TOP] &&
        null != e.surfaces[n.m.WIDGET_BOTTOM] &&
        null != e.surfaces[n.m.ADD_WIDGET_PREVIEW]
    );
}
function T() {
    let e = A.Q_.useSetting(),
        t = (0, l.bG)([f.default], () => f.default.getCurrentUser()),
        a = (0, G.A)(t?.id),
        n = (0, l.bG)([p.A], () => p.A.getAllConfigsByApplication()),
        T = (0, l.bG)([p.A], () => p.A.getFeaturedApplicationIds()),
        w = (0, l.bG)([p.A], () => p.A.getDeveloperApplicationIds()),
        P = (0, u.sw)(),
        C = h.A.useConfig({ location: s.A.USER_PROFILE_MODAL_V2 }).enabled && P;
    return (
        i.useEffect(() => {
            ((0, c.Wq)().catch(() => {}), e && (0, c.i$)().catch(() => {}));
        }, [e]),
        i.useMemo(() => {
            let t = new Set(a.filter((e) => e instanceof d.R).map((e) => e.applicationId)),
                i = new Set(a.map((e) => e.type));
            return L.Zc.filter((e) => o.has(e)).flatMap((a) => {
                switch (a) {
                    case r.x.APPLICATION: {
                        let a = new Set([...T, ...(e ? w : [])]);
                        return Object.values(n)
                            .map((e) => e[0])
                            .filter(_.Vq)
                            .filter((e) => a.has(e.application_id))
                            .filter((e) => !t.has(e.application_id))
                            .filter(S)
                            .map((e) => new d.R({ applicationId: e.application_id }));
                    }
                    case r.x.CLIPS_GALLERY:
                        if (!C || i.has(a)) return [];
                        return new E.kM({ clips: [] });
                    default:
                        if ((0, I.hL)(a)) {
                            if (i.has(a)) return [];
                            return new I.Yy({ type: a, games: [] });
                        }
                        return (0, _.xb)(a);
                }
            });
        }, [e, n, T, w, a, C])
    );
}
