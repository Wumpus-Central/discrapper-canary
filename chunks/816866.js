let i;
(n(323874), n(14289), n(35956), n(321073));
var r = n(582128),
    a = n(462180),
    s = n(882035),
    l = n(121894),
    o = n(506774),
    d = n(858899),
    c = n(87558);
let u = "__DEBUG_PROFILE_EFFECTS_STORE",
    _ = {
        profileEffects:
            null == (i = o.w.get(u)) || "object" != typeof i || Array.isArray(i)
                ? {}
                : Object.fromEntries(
                      Object.entries(i).map((e) => {
                          let [t, n] = e;
                          return [t, { ...n, effects: Array.isArray(n?.effects) ? n.effects : [] }];
                      }),
                  ),
    },
    E = (e) => {
        try {
            o.w.set(u, e.profileEffects);
        } catch (e) {
            (console.error(e),
                (0, d.P0)({
                    text: "This file is too large to save into localstorage. You will be able to view but not persist these changes.",
                    variant: "critical",
                }));
        }
    },
    A = (0, s.h)((e) => ({
        ..._,
        upsertProfileEffect: (t) =>
            (0, l.r)(() => {
                e((e) => {
                    let n = { ...e };
                    return ((n.profileEffects[t.skuId] = t), E(n), n);
                });
            }),
        deleteProfileEffect: (t) =>
            (0, l.r)(() => {
                e((e) => {
                    let n = { ...e };
                    return (delete n.profileEffects[t], E(n), n);
                });
            }),
        clearAll: () =>
            (0, l.r)(() => {
                e(() => (o.w.remove(u), { profileEffects: {} }));
            }),
    }));
n.d(
    t,
    {},
    {
        ZK: (e) => {
            let t = A((t) => (null != e ? t.profileEffects[e] : null)),
                n = r.useRef([]);
            return (
                r.useEffect(
                    () => () => {
                        (n.current.forEach((e) => {
                            URL.revokeObjectURL(e);
                        }),
                            (n.current = []));
                    },
                    [],
                ),
                r.useMemo(() => {
                    if (null == t) return null;
                    let e = t.stillFrames,
                        i = null != e ? { ...e } : {};
                    for (let e in i) {
                        let t = i[e];
                        null != t &&
                            (i[e] = {
                                ...t,
                                src: (function (e) {
                                    let t = (0, c.fB)(e);
                                    return (n.current.push(t), t);
                                })(t.base64),
                            });
                    }
                    return { ...t, stillFrames: i };
                }, [t])
            );
        },
        pF: function () {
            return A((e) => {
                let { profileEffects: t } = e;
                return Object.values(t);
            }, a.x);
        },
        wu: A,
    },
);
