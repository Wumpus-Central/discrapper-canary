let r, o, a, i, l;
n.d(t, { r: () => v });
var s,
    _ = n(47167),
    c = n(734057),
    d = n(994500),
    p = n(287809),
    u = n(857529),
    m = n(385703),
    g = n(855986),
    h = n(649724),
    x = n(485389),
    C = n(371311),
    f = n(542674),
    b = n(996808);
let v =
    ((s = function (e, t) {
        if (!(0, x.L)()) return [];
        let n = new Set(Object.keys((0, C.G)(!0))),
            r = t.trim().toLocaleLowerCase(),
            o =
                m.A.getProjects().find((t) => {
                    let { id: n } = t;
                    return n === e;
                })?.name ?? "Chats";
        return m.A.getRememberedThreads()
            .filter((e) => {
                let { guildId: t, parentId: n } = e;
                return (0, u.c)(t, n);
            })
            .filter((t) => !n.has(t.id) && m.A.getThreadProject(t.id) === e)
            .map((e) => {
                let t = c.A.getChannel(e.id),
                    n = null == t ? e.name : (0, _.m1)(t, p.default, d.A);
                return { ...e, name: n, displayName: (0, f.lJ)(n).displayName, archivedAt: (0, b.$)(e, t) };
            })
            .filter((e) => `${e.displayName} ${o}`.toLocaleLowerCase().includes(r))
            .sort((e, t) => (e.archivedAt !== t.archivedAt ? t.archivedAt - e.archivedAt : t.id.localeCompare(e.id)));
    }),
    (a = -1),
    (i = -1),
    (l = new Map()),
    function () {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        let _ = g.Ay.Emitter.getChangeSentinel(),
            c = h.A.load(),
            d = p.default.getCurrentUser();
        (a !== _ || r !== c || o !== d || 0 !== i) && ((o = d), (i = 0), (a = _), (r = c), (l = new Map()));
        let u = l;
        for (let e of t) (u.has(e) || u.set(e, new Map()), (u = u.get(e)));
        return (u.has(s) || u.set(s, s(...t)), u.get(s));
    });
