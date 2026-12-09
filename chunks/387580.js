t.d(a, { A: () => N });
var l,
    i = t(582128),
    n = t(158390),
    r = (((l = {}).DRAFT = "draft"), (l.PUBLISHED = "published"), l),
    s = t(855986),
    c = t(620632),
    d = t(382483),
    o = t(385113),
    u = t(945810),
    p = t(633075),
    A = t(116281),
    m = t(667049),
    f = t(71393),
    E = t(287809),
    g = t(499466),
    I = t(610197),
    L = t(316601);
let _ = new n.A(3e4, 3e5);
function N() {
    let e, a;
    ((e = (0, s.bG)([f.A, u.Bt], () => (0, g.d_)(f.A.getGuildsArray(), "useConjureServerWidgetOffers"))),
        (a = (0, s.bG)([L.A], () => L.A.getFetchState())),
        i.useEffect(() => {
            ("success" === a && _.succeed(),
                e && ("unattempted" === a ? (0, I.y)() : "error" !== a || _.pending || _.fail(() => (0, I.y)())));
        }, [e, a]));
    let t = (0, s.bG)([L.A], () => L.A.getProjects());
    i.useEffect(() => {
        let e = !1;
        return (
            !(async function (e, a) {
                for (let t of e) {
                    if (a()) return;
                    try {
                        await (0, d.un)(t);
                    } catch (l) {
                        if (!(l instanceof c.oh) || 429 !== l.status) continue;
                        let e = l.retryAfter ?? 5;
                        if ((await new Promise((a) => setTimeout(a, 1e3 * e)), a())) return;
                        try {
                            await (0, d.un)(t);
                        } catch {}
                    }
                }
            })(
                t.map((e) => e.application_id),
                () => e,
            ),
            () => {
                e = !0;
            }
        );
    }, [t]);
    let l = (0, s.bG)([E.default], () => E.default.getCurrentUser()),
        n = (0, m.A)(l?.id),
        N = (0, s.bG)([o.A], () => o.A.getAllConfigsByApplication()),
        x = (0, s.bG)([f.A], () => f.A.getGuilds());
    return i.useMemo(() => {
        let e = new Set(n.filter((e) => e instanceof p.R).map((e) => e.applicationId)),
            a = new Map();
        for (let { application_id: l, guild_id: i } of t) {
            let t = N[l]?.find((e) => {
                let { status: a } = e;
                return a === r.PUBLISHED;
            });
            !(null == i || null == x[i] || e.has(l)) &&
                null != t &&
                (0, A.q)(t) &&
                a.set(i, [...(a.get(i) ?? []), new p.R({ applicationId: l })]);
        }
        return Array.from(a, (e) => {
            let [a, t] = e;
            return { guildId: a, guildName: x[a]?.name ?? "", widgets: t };
        });
    }, [t, N, x, n]);
}
