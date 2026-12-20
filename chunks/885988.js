a.d(t, { A: () => C, q: () => G });
var i = a(582128),
    n = a(598748),
    r = a(540185),
    s = a(164636),
    l = a(793574),
    p = a(382483),
    c = a(385113),
    A = a(734066),
    u = a(253932),
    f = a(287809),
    o = a(403362);
let _ = new Set([
    r.x.CLIPS_GALLERY,
    r.x.APPLICATION,
    r.x.FAVORITE_GAMES,
    r.x.PLAYED_GAMES,
    r.x.CURRENT_GAMES,
    r.x.WANT_TO_PLAY_GAMES,
]);
var d = a(633075),
    E = a(424595),
    h = a(289173),
    I = a(142288),
    L = a(264382),
    S = a(667049),
    w = a(229231);
function G(e) {
    return (0, I.n7)(e.surfaces) && null != e.surfaces[n.m.ADD_WIDGET_PREVIEW];
}
function C() {
    let e = u.Q_.useSetting(),
        t = (0, s.bG)([f.default], () => f.default.getCurrentUser()),
        a = (0, S.A)(t?.id),
        n = (0, s.bG)([c.A], () => c.A.getAllConfigsByApplication()),
        I = (0, s.bG)([c.A], () => c.A.getFeaturedApplicationIds()),
        C = (0, s.bG)([c.A], () => c.A.getDeveloperApplicationIds()),
        P = (0, A.sw)(),
        R = L.A.useConfig({ location: l.A.USER_PROFILE_MODAL_V2 }).enabled && P;
    return (
        i.useEffect(() => {
            ((0, p.Wq)().catch(() => {}), e && (0, p.i$)().catch(() => {}));
        }, [e]),
        i.useMemo(() => {
            let t = new Set(a.filter((e) => e instanceof d.R).map((e) => e.applicationId)),
                i = new Set(a.map((e) => e.type));
            return w.Zc.filter((e) => _.has(e)).flatMap((a) => {
                switch (a) {
                    case r.x.APPLICATION: {
                        let a = new Set([...I, ...(e ? C : [])]);
                        return Object.values(n)
                            .map((e) => e[0])
                            .filter(o.Vq)
                            .filter((e) => a.has(e.application_id))
                            .filter((e) => !t.has(e.application_id))
                            .filter(G)
                            .map((e) => new d.R({ applicationId: e.application_id }));
                    }
                    case r.x.CLIPS_GALLERY:
                        if (!R || i.has(a)) return [];
                        return new E.kM({ clips: [] });
                    default:
                        if ((0, h.hL)(a)) {
                            if (i.has(a)) return [];
                            return new h.Yy({ type: a, games: [] });
                        }
                        return (0, o.xb)(a);
                }
            });
        }, [e, n, I, C, a, R])
    );
}
