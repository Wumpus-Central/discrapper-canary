t.d(n, { A: () => C, K: () => h });
var l = t(582128),
    u = t(71393),
    a = t(260498),
    r = t(426035),
    i = t(29790),
    s = t(722701),
    c = t(984782),
    f = t(477900),
    p = t(192308);
let o = "conjure-publish";
var d = t(738604);
function h(e, n, l) {
    if (
        (function (e, n) {
            let t = a.Ay.getProject(e);
            if (null == t || !0 === n.busy || (0, d.t8)(e) || s.A.isProjectPublishing(e)) return !1;
            let l = s.A.getPublishStatus(e),
                f = (0, r.P8)(t, null == t.guild_id ? null : u.A.getGuild(t.guild_id), a.Ay.getIntegrationStatus(e));
            return null != (0, c.a1)(t, l, f) || (l?.safetyHold !== !0 && (0, i.oH)(l?.views));
        })(e, l)
    ) {
        var h;
        let u, a;
        return void ((h = { projectId: e, publishOptions: l, entryPoint: n }),
        (u = (0, p.lx)()),
        (a = { current: !1 }),
        (0, p.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    t.e(483754),
                    t.e(884903),
                    t.e(514595),
                    t.e(461007),
                    t.e(264236),
                    t.e(592028),
                    t.e(849616),
                    t.e(425906),
                    t.e(123216),
                    t.e(182408),
                    t.e(41250),
                    t.e(177102),
                    t.e(980925),
                    t.e(499941),
                    t.e(83835),
                    t.e(996034),
                    t.e(60086),
                    t.e(460773),
                    t.e(208018),
                    t.e(24922),
                    t.e(451778),
                    t.e(752516),
                    t.e(134504),
                    t.e(608457),
                    t.e(155326),
                    t.e(788064),
                    t.e(801342),
                    t.e(425420),
                    t.e(924945),
                ]).then(t.bind(t, 12904));
                return (n) => (0, f.jsx)(e, { ...n, ...h, savingRef: a });
            },
            {
                modalKey: o,
                contextKey: u,
                onCloseRequest: () => {
                    a.current || (0, p.Oo)(o, u);
                },
            },
        ));
    }
    !(async function (e, n, t) {
        try {
            await (0, d.FZ)(e, n, t);
        } catch (n) {
            console.error("[conjure] publish action failed", e, n);
        }
    })(e, n, l);
}
function C(e, n, t) {
    let u = l.useContext(d.bI),
        a = t ?? u;
    return l.useCallback(
        (t) => {
            null == e || null == n || null == a || n.disabled || h(e, t, a);
        },
        [e, n, a],
    );
}
