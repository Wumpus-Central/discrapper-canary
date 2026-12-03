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
    p = a(633075),
    A = a(116281),
    E = a(667049),
    f = a(71393),
    I = a(287809),
    m = a(499466),
    g = a(73153),
    _ = a(46653),
    L = a(951178),
    R = a(316601),
    h = a(652215);
async function T() {
    if ("loading" === R.A.getFetchState()) return;
    let e = _.default.getId();
    g.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START" });
    try {
        let { body: t } = await c.Bo.get({
            url: h.Rsh.CONJURE_PROJECTS,
            query: { supported_surfaces: L.q7.PROFILE_WIDGET, installed: !0 },
            rejectWithError: !0,
        });
        if (_.default.getId() !== e) return;
        g.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS", projects: t });
    } catch {
        if (_.default.getId() !== e) return;
        g.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL" });
    }
}
let N = new n.A(3e4, 3e5);
function x() {
    let e, t;
    ((e = (0, s.bG)([f.A, u.Bt], () => (0, m.d_)(f.A.getGuildsArray(), "useConjureServerWidgetOffers"))),
        (t = (0, s.bG)([R.A], () => R.A.getFetchState())),
        i.useEffect(() => {
            ("success" === t && N.succeed(),
                e && ("unattempted" === t ? T() : "error" !== t || N.pending || N.fail(() => T())));
        }, [e, t]));
    let a = (0, s.bG)([R.A], () => R.A.getProjects());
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
    let l = (0, s.bG)([I.default], () => I.default.getCurrentUser()),
        n = (0, E.A)(l?.id),
        g = (0, s.bG)([o.A], () => o.A.getAllConfigsByApplication()),
        _ = (0, s.bG)([f.A], () => f.A.getGuilds());
    return i.useMemo(() => {
        let e = new Set(n.filter((e) => e instanceof p.R).map((e) => e.applicationId)),
            t = new Map();
        for (let { application_id: l, guild_id: i } of a) {
            let a = g[l]?.find((e) => {
                let { status: t } = e;
                return t === r.PUBLISHED;
            });
            !(null == i || null == _[i] || e.has(l)) &&
                null != a &&
                (0, A.q)(a) &&
                t.set(i, [...(t.get(i) ?? []), new p.R({ applicationId: l })]);
        }
        return Array.from(t, (e) => {
            let [t, a] = e;
            return { guildId: t, guildName: _[t]?.name ?? "", widgets: a };
        });
    }, [a, g, _, n]);
}
