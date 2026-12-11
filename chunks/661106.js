var i = t(73153),
    l = t(195880),
    r = t(71393),
    u = t(596556),
    a = t(382541),
    d = t(639519),
    c = t(233470);
t(951178);
var o = t(246338),
    s = t(525530),
    p = t(258576),
    _ = t(146587);
function f(e) {
    (i.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !0 }),
        setTimeout(() => i.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 }), 3e4));
}
let h = new Map(),
    m = new Set();
(i.h.subscribe("CONJURE_PROJECT_CREATE_PROGRESS", (e) => {
    let { nonce: n, projectId: t, wsTicket: i } = e;
    h.get(n)?.(t, i);
}),
    t.d(
        n,
        {},
        {
            $c: function (e) {
                return e.trim().length >= 2;
            },
            Du: function (e) {
                return m.has(e);
            },
            Zz: function (e, n) {
                return ("guild" === e.install_scope) != (null != n);
            },
            yG: function (e, n, t) {
                let i = null,
                    k = !1;
                return {
                    confirm: async function (R, g, C) {
                        let { name: E, copy: w } = g;
                        if (k) return null;
                        k = !0;
                        let y = E.trim(),
                            x = !0 === w;
                        try {
                            (i?.guildId !== R || i.name !== y || i.copy !== x) &&
                                (i?.abandon(),
                                (i = (function (e, n, t, i) {
                                    let k,
                                        { name: R, copy: g } = t,
                                        { preloadPreview: C, shareTicket: E, onReserved: w } = i,
                                        y = _.intl.string(p.default.Cn8H0Y),
                                        x = y,
                                        T = null,
                                        b = null,
                                        v = !1,
                                        I = !1,
                                        S = (function (e) {
                                            if (null == e) return null;
                                            let n = r.A.getGuild(e);
                                            return null != n && (0, o.sM)(n, "ConjureRemix") ? e : null;
                                        })(n),
                                        G = (0, l.m)();
                                    h.set(G, (e, n) => {
                                        (h.delete(G),
                                            (b = e),
                                            m.add(e),
                                            (0, a.vG)(e, n),
                                            f(e),
                                            (0, u.ensureConnection)(e),
                                            w?.(e, S));
                                    });
                                    let j = (0, c.iR)({
                                        name: R,
                                        ...(null != S ? { guild_id: S } : {}),
                                        remix_source_project_id: e.id,
                                        remix_share_ticket: E,
                                        remix_copy: g,
                                        nonce: G,
                                    }).then(
                                        (e) => (
                                            h.delete(G),
                                            m.delete(e.id),
                                            null != e.remix_preview &&
                                                ((0, c.A5)(e.id, e.remix_preview), I || (k = C?.(e))),
                                            null == b && f(e.id),
                                            (0, u.ensureConnection)(e.id),
                                            e
                                        ),
                                        (e) => (
                                            e instanceof d.DS && "project_limit" === e.reason && (x = (0, d.mG)(e)),
                                            h.delete(G),
                                            null != b && (m.delete(b), (0, u.Bn)(b)),
                                            null
                                        ),
                                    );
                                    return {
                                        guildId: n,
                                        name: R,
                                        copy: g,
                                        open: async function () {
                                            v = !0;
                                            let n = await j;
                                            if (null == n) return { ok: !1, message: x, kept: !1 };
                                            if (!0 !== n.remix_accepted) {
                                                var t;
                                                let i = await ((t = n.id),
                                                (T ??= (0, s.Io)(
                                                    (0, a.gA)(e.id, null != E ? { share_ticket: E } : void 0),
                                                    t,
                                                    g,
                                                ).catch(() => "rejected")));
                                                if ("unreachable" === i)
                                                    return ((T = null), (v = !1), { ok: !1, message: y, kept: !0 });
                                                if ("rejected" === i)
                                                    return (
                                                        k?.(),
                                                        (0, u.Bn)(n.id),
                                                        await (0, c.xx)(n.id).catch(() => void 0),
                                                        { ok: !1, message: y, kept: !1 }
                                                    );
                                            }
                                            return { ok: !0, projectId: n.id, guildId: S };
                                        },
                                        abandon: function () {
                                            v ||
                                                I ||
                                                ((I = !0),
                                                j.then((e) => {
                                                    (k?.(), null != e && (0, u.Bn)(e.id));
                                                }));
                                        },
                                    };
                                })(e, R, { name: y, copy: x }, { preloadPreview: n, shareTicket: t, onReserved: C })));
                            let k = await i.open();
                            return (k.ok || k.kept || (i = null), k);
                        } finally {
                            k = !1;
                        }
                    },
                    dismiss: () => i?.abandon(),
                };
            },
        },
    ));
