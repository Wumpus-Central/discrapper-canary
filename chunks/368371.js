var s = r(506774),
    n = r(610708),
    a = r(825467),
    l = r(148160);
let i = "CapStateRecovery";
r.d(
    t,
    {},
    {
        k: function (e, t) {
            try {
                let r = s.w.get(i);
                if (null != r && !(0, a.n)(r)) return ((0, n.f3)("Stored Cap recovery data is unreadable"), !1);
                let u = r ?? {};
                if (e in u && JSON.stringify(u[e]) !== JSON.stringify(t))
                    return ((0, n.f3)(`Stored Cap recovery data already exists: ${e}`), !1);
                return (
                    e in u ||
                        (0, l.J4)({
                            getRaw: (e) => s.w.getRaw(e),
                            setRaw: (e, t) => s.w.setRaw(e, t),
                            remove: (e) => s.w.remove(e),
                            keys: () => s.w.keys(),
                        }).setRaw(i, JSON.stringify({ ...u, [e]: t })),
                    (0, n.f3)(`Invalid stored Cap data: ${e}`),
                    !0
                );
            } catch (e) {
                return ((0, n.f3)("Unable to preserve invalid stored Cap data", e), !1);
            }
        },
    },
);
