n(321073);
var i = n(77729),
    r = n(927813),
    a = n(723702),
    s = n(419490),
    l = n(341923),
    o = n(696016);
function d() {
    return (0, a.xl)() && i.A.features.supports("clips_storage_size");
}
function c(e) {
    return i.A.fileManager.join(e, o.SC);
}
function u(e, t) {
    let { scope: n, afterDays: i, now: a, excludedClipIds: s } = t,
        l = a - i * r.A.Millis.DAY;
    return e.filter(
        (e) =>
            e.createdAt < l &&
            e.type === o.nQ.CLIP &&
            !0 !== e.isFavorite &&
            !1 === e.isPosted &&
            !0 !== e.pending &&
            !0 !== e.isCandidate &&
            !s.has(e.id) &&
            (function (e, t) {
                switch (t) {
                    case o.EF.ALL:
                        return !0;
                    case o.EF.AUTO:
                        return "auto" === e.clipMethod;
                    case o.EF.MANUAL:
                        return "manual" === e.clipMethod;
                    default:
                        return !1;
                }
            })(e, n),
    );
}
n.d(
    t,
    {},
    {
        C5: function (e) {
            return "auto" === e && d() && (0, l.s)() && s.Ay.getEnableAutoclipping();
        },
        Fk: function (e, t) {
            return i.A.fileManager.dirname(e) === c(t);
        },
        SF: function (e, t, n) {
            let i = e.reduce((e, t) => e + (t.sizeBytes ?? 0), 0);
            if (i <= t) return [];
            let r = e.filter((e) => e.id !== n && !0 !== e.pending).sort((e, t) => e.createdAt - t.createdAt),
                a = [];
            for (let e of r) {
                if (i <= t) break;
                (a.push(e), (i -= e.sizeBytes ?? 0));
            }
            return a;
        },
        jD: u,
        rG: function (e) {
            let { autoDeleteScope: t, autoDeleteAfterDays: n } = e;
            return u(Object.values(s.Ay.getClips()), {
                scope: t,
                afterDays: n,
                now: Date.now(),
                excludedClipIds: s.Ay.getExportingClipIds(),
            });
        },
        rX: d,
        xT: c,
    },
);
