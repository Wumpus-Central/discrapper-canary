n(321073);
var i = n(826171),
    r = n(435558),
    a = n.n(r),
    s = n(803805),
    l = n(873298),
    o = n(813827),
    d = n(767589),
    c = n(355097);
n(652215);
let u = { [c.oD.PRELOADED_USER_SETTINGS]: l.nT, [c.oD.FRECENCY_AND_FAVORITES_SETTINGS]: s.aw };
function _(e, t) {
    if (null == t) return null;
    try {
        return (0, d.ii)(e, t);
    } catch (e) {
        throw Error(`Settings proto failed to deserialize (potentially corrupt): ${e}`);
    }
}
function E(e, t) {
    return (0, d.ob)(e, t);
}
function A(e, t, n) {
    return ((null == t || "null" === t) && (t = "0"), t in e.guilds || (e.guilds[t] = l.nx.create()), n(e.guilds[t]));
}
function f(e, t, n) {
    return (t in e.channels || (e.channels[t] = l.Ju.create()), n(e.channels[t]));
}
n.d(
    t,
    {},
    {
        $o: A,
        Gd: function (e) {
            return _(l.nT, e);
        },
        Mr: function (e, t) {
            let n = Object.entries(e);
            if (n.length > t)
                for (
                    n = a()
                        .sortBy(n, (e) => {
                            let [t, n] = e;
                            return n.recentUses[n.recentUses.length - 1];
                        })
                        .reverse();
                    n.length > t;
                )
                    n.pop();
            let i = {};
            for (let [e, t] of n) {
                let n = s.zT.create();
                ((n.frecency = t.frecency),
                    (n.recentUses = t.recentUses.filter((e) => null != e && e > 0).map(String)),
                    (n.score = Math.round(t.score)),
                    (n.totalUses = t.totalUses),
                    (i[e] = n));
            }
            return i;
        },
        RK: function (e, t, n) {
            for (let e in ((t = { ...t }), n)) delete t[e];
            for (let r of (e.mergePartial(t, n), e.fields)) {
                if ("message" !== r.kind || r.repeat !== i.sA.NO) continue;
                let e = r.localName,
                    a = n[e];
                if (null == a) continue;
                let s = r.T();
                t[e] = s.fromBinary(s.toBinary(a), d.Su);
            }
            return t;
        },
        VB: f,
        Y5: function (e, t) {
            return null != t && e in u ? _(u[e], t) : null;
        },
        aw: function (e, t) {
            return E(u[e], t);
        },
        gc: function (e, t, n, i) {
            var r;
            return ((r = (e) => f(e, n, i)), null == e.guilds && (e.guilds = l.KJ.create()), A(e.guilds, t, r));
        },
        ii: _,
        ob: E,
        vI: function (e, t) {
            null == e.versions && (e.versions = o.u.create());
            let n = 0;
            for (let e of t) {
                if (e.version <= n) throw Error("Migrations are out of order or there is a duplicate version");
                n = e.version;
            }
            let i = 0.1 > Math.random(),
                r = !1,
                a = [];
            for (let n of t) {
                if (n.version <= e.versions.clientVersion) {
                    i && n.cleanup?.();
                    continue;
                }
                let t = n.run(e);
                if (((e.versions.clientVersion = n.version), !1 === t)) {
                    n.cleanup?.();
                    continue;
                }
                ((r = !0), null != n.cleanup && a.push(n.cleanup));
            }
            return { proto: e, isDirty: r, cleanupFuncs: a };
        },
    },
);
