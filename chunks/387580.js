a.d(t, { A: () => x });
var l,
    i = a(582128),
    n = a(158390),
    r = (((l = {}).DRAFT = "draft"), (l.PUBLISHED = "published"), l),
    s = a(855986),
    c = a(620632),
    d = a(382483),
    o = a(385113),
    u = a(945810),
    A = a(633075),
    p = a(116281),
    m = a(667049),
    f = a(71393),
    g = a(287809),
    E = a(499466),
    I = a(610197),
    L = a(316601);
let _ = new n.A(3e4, 3e5);
function x() {
    let e, t;
    ((e = (0, s.bG)([f.A, u.Bt], () => (0, E.d_)(f.A.getGuildsArray(), "useConjureServerWidgetOffers"))),
        (t = (0, s.bG)([L.A], () => L.A.getFetchState())),
        i.useEffect(() => {
            ("success" === t && _.succeed(),
                e && ("unattempted" === t ? (0, I.y)() : "error" !== t || _.pending || _.fail(() => (0, I.y)())));
        }, [e, t]));
    let a = (0, s.bG)([L.A], () => L.A.getProjects());
    i.useEffect(() => {
        let e = !1;
        return (
            !(async function (e, t) {
                for (let a of e) {
                    if (t()) return;
                    try {
                        await (0, d.un)(a);
                    } catch (l) {
                        if (!(l instanceof c.oh) || 429 !== l.status) continue;
                        let e = l.retryAfter ?? 5;
                        if ((await new Promise((t) => setTimeout(t, 1e3 * e)), t())) return;
                        try {
                            await (0, d.un)(a);
                        } catch {}
                    }
                }
            })(
                a.map((e) => e.application_id),
                () => e,
            ),
            () => {
                e = !0;
            }
        );
    }, [a]);
    let l = (0, s.bG)([g.default], () => g.default.getCurrentUser()),
        n = (0, m.A)(l?.id),
        x = (0, s.bG)([o.A], () => o.A.getAllConfigsByApplication()),
        N = (0, s.bG)([f.A], () => f.A.getGuilds());
    return i.useMemo(() => {
        let e = new Set(n.filter((e) => e instanceof A.R).map((e) => e.applicationId)),
            t = new Map();
        for (let { application_id: l, guild_id: i } of a) {
            let a = x[l]?.find((e) => {
                let { status: t } = e;
                return t === r.PUBLISHED;
            });
            !(null == i || null == N[i] || e.has(l)) &&
                null != a &&
                (0, p.q)(a) &&
                t.set(i, [...(t.get(i) ?? []), new A.R({ applicationId: l })]);
        }
        return Array.from(t, (e) => {
            let [t, a] = e;
            return { guildId: t, guildName: N[t]?.name ?? "", widgets: a };
        });
    }, [a, x, N, n]);
}
