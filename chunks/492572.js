n(321073);
var l = n(582128),
    r = n(896170),
    i = n(855986),
    a = n(273626),
    u = n(787763),
    s = n(760751),
    o = n(950902);
let c = ["label", "description"];
n.d(
    t,
    {},
    {
        PS: function (e, t, n, l) {
            let i = new Set(l),
                a =
                    "" === t.trim()
                        ? e.filter((e) => i.has(e.value) || n.includes(e.value))
                        : (0, r.Ht)([...e], t, { keys: c }).slice(0, 50),
                u = new Set(a.map((e) => e.value)),
                s = l
                    .filter((e) => !u.has(e))
                    .map((t) => e.find((e) => e.value === t) ?? { id: t, value: t, label: t });
            return (0, o.U5)([...a, ...s], l);
        },
        TA: function () {
            l.useEffect(() => {
                a.A.getDetectableGames();
            }, []);
            let e = (0, i.bG)([s.A], () => s.A.games);
            return l.useCallback((e) => s.A.getDetectableGame(e)?.name, [e]);
        },
        y8: function () {
            l.useEffect(() => {
                a.A.getDetectableGames();
            }, []);
            let e = (0, i.bG)([s.A], () => s.A.games),
                t = (0, i.bG)([u.Ay], () =>
                    u.Ay.getRunningGames()
                        .flatMap((e) => (null != e.id ? [e.id] : []))
                        .join(","),
                ),
                n = l.useMemo(() => {
                    let t = new Set(),
                        n = [];
                    for (let l of e)
                        t.has(l.id) ||
                            (t.add(l.id),
                            n.push({
                                id: l.id,
                                value: l.id,
                                label: l.name,
                                description: l.aliases.length > 0 ? l.aliases.join(", ") : void 0,
                            }));
                    return n;
                }, [e]);
            return l.useMemo(() => ({ allOptions: n, runningIds: t.split(",") }), [n, t]);
        },
    },
);
