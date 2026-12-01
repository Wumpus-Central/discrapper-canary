var t = n(73153),
    u = n(195880),
    i = n(71393),
    a = n(540665),
    r = n(382541),
    d = n(639519),
    o = n(233470);
n(951178);
var c = n(246338),
    s = n(525530),
    f = n(258576),
    m = n(792996);
function p(e) {
    (t.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !0 }),
        setTimeout(() => t.h.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: e, starting: !1 }), 3e4));
}
let h = new Map(),
    _ = new Set();
(t.h.subscribe("CONJURE_PROJECT_CREATE_PROGRESS", (e) => {
    let { nonce: l, projectId: n, wsTicket: t } = e;
    h.get(l)?.(n, t);
}),
    n.d(
        l,
        {},
        {
            $c: function (e) {
                return e.trim().length >= 2;
            },
            Du: function (e) {
                return _.has(e);
            },
            Zz: function (e, l) {
                return ("guild" === e.install_scope) != (null != l);
            },
            yG: function (e, l, n) {
                let t = null,
                    g = !1;
                return {
                    confirm: async function (v, E, R) {
                        let { name: y, copy: C } = E;
                        if (g) return null;
                        g = !0;
                        let I = y.trim(),
                            k = !0 === C;
                        try {
                            (t?.guildId !== v || t.name !== I || t.copy !== k) &&
                                (t?.abandon(),
                                (t = (function (e, l, n, t) {
                                    let g,
                                        { name: v, copy: E } = n,
                                        { preloadPreview: R, shareTicket: y, onReserved: C } = t,
                                        I = m.intl.string(f.default.Cn8H0Y),
                                        k = I,
                                        w = null,
                                        S = null,
                                        T = !1,
                                        b = !1,
                                        A = (function (e) {
                                            if (null == e) return null;
                                            let l = i.A.getGuild(e);
                                            return null != l && (0, c.sM)(l, "ConjureRemix") ? e : null;
                                        })(l),
                                        M = (0, u.m)();
                                    h.set(M, (e, l) => {
                                        (h.delete(M),
                                            (S = e),
                                            _.add(e),
                                            (0, r.vG)(e, l),
                                            p(e),
                                            (0, a.ensureConnection)(e),
                                            C?.(e, A));
                                    });
                                    let P = (0, o.iR)({
                                        name: v,
                                        ...(null != A ? { guild_id: A } : {}),
                                        remix_source_project_id: e.id,
                                        remix_share_ticket: y,
                                        remix_copy: E,
                                        nonce: M,
                                    }).then(
                                        (e) => (
                                            h.delete(M),
                                            _.delete(e.id),
                                            null != e.remix_preview &&
                                                ((0, o.A5)(e.id, e.remix_preview), b || (g = R?.(e))),
                                            null == S && p(e.id),
                                            (0, a.ensureConnection)(e.id),
                                            e
                                        ),
                                        (e) => (
                                            e instanceof d.DS && "project_limit" === e.reason && (k = (0, d.mG)(e)),
                                            h.delete(M),
                                            null != S && (_.delete(S), (0, a.Bn)(S)),
                                            null
                                        ),
                                    );
                                    return {
                                        guildId: l,
                                        name: v,
                                        copy: E,
                                        open: async function () {
                                            T = !0;
                                            let l = await P;
                                            if (null == l) return { ok: !1, message: k, kept: !1 };
                                            if (!0 !== l.remix_accepted) {
                                                var n;
                                                let t = await ((n = l.id),
                                                (w ??= (0, s.Io)(
                                                    (0, r.gA)(e.id, null != y ? { share_ticket: y } : void 0),
                                                    n,
                                                    E,
                                                ).catch(() => "rejected")));
                                                if ("unreachable" === t)
                                                    return ((w = null), (T = !1), { ok: !1, message: I, kept: !0 });
                                                if ("rejected" === t)
                                                    return (
                                                        g?.(),
                                                        (0, a.Bn)(l.id),
                                                        await (0, o.xx)(l.id).catch(() => void 0),
                                                        { ok: !1, message: I, kept: !1 }
                                                    );
                                            }
                                            return { ok: !0, projectId: l.id, guildId: A };
                                        },
                                        abandon: function () {
                                            T ||
                                                b ||
                                                ((b = !0),
                                                P.then((e) => {
                                                    (g?.(), null != e && (0, a.Bn)(e.id));
                                                }));
                                        },
                                    };
                                })(e, v, { name: I, copy: k }, { preloadPreview: l, shareTicket: n, onReserved: R })));
                            let g = await t.open();
                            return (g.ok || g.kept || (t = null), g);
                        } finally {
                            g = !1;
                        }
                    },
                    dismiss: () => t?.abandon(),
                };
            },
        },
    ));
