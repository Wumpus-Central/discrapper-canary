var l = a(582128),
    i = a(158390),
    n = a(179043),
    r = a(855986),
    s = a(620632),
    c = a(382483),
    d = a(385113),
    o = a(945810),
    u = a(633075),
    A = a(885988),
    p = a(667049),
    m = a(71393),
    f = a(287809),
    g = a(499466),
    E = a(610197),
    I = a(316601);
let L = new i.A(3e4, 3e5);
function N(e) {
    let t = e?.find((e) => {
        let { status: t } = e;
        return t === n.h.PUBLISHED;
    });
    return null != t && (0, A.q)(t);
}
a.d(
    t,
    {},
    {
        A: function () {
            let e, t;
            ((e = (0, r.bG)([m.A, o.Bt], () => (0, g.d_)(m.A.getGuildsArray(), "useConjureServerWidgetOffers"))),
                (t = (0, r.bG)([I.A], () => I.A.getFetchState())),
                l.useEffect(() => {
                    ("success" === t && L.succeed(),
                        e &&
                            ("unattempted" === t
                                ? (0, E.y)()
                                : "error" !== t || L.pending || L.fail(() => (0, E.y)())));
                }, [e, t]));
            let a = (0, r.bG)([I.A], () => I.A.getProjects());
            l.useEffect(() => {
                let e = !1;
                return (
                    !(async function (e, t) {
                        for (let a of e) {
                            if (t()) return;
                            try {
                                await (0, c.un)(a);
                            } catch (l) {
                                if (!(l instanceof s.oh) || 429 !== l.status) continue;
                                let e = l.retryAfter ?? 5;
                                if ((await new Promise((t) => setTimeout(t, 1e3 * e)), t())) return;
                                try {
                                    await (0, c.un)(a);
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
            let i = (0, r.bG)([f.default], () => f.default.getCurrentUser()),
                n = (0, p.A)(i?.id),
                A = (0, r.bG)([d.A], () => d.A.getAllConfigsByApplication()),
                _ = (0, r.bG)([m.A], () => m.A.getGuilds());
            return l.useMemo(() => {
                let e = new Set(n.filter((e) => e instanceof u.R).map((e) => e.applicationId)),
                    t = new Map();
                for (let { application_id: l, guild_id: i } of a)
                    !(null == i || null == _[i] || e.has(l)) &&
                        N(A[l]) &&
                        t.set(i, [...(t.get(i) ?? []), new u.R({ applicationId: l })]);
                return Array.from(t, (e) => {
                    let [t, a] = e;
                    return { guildId: t, guildName: _[t]?.name ?? "", widgets: a };
                });
            }, [a, A, _, n]);
        },
        N: N,
    },
);
