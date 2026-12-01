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
let p = new Map(),
    h = new Set();
(t.h.subscribe("CONJURE_PROJECT_CREATE_PROGRESS", (e) => {
    let { nonce: l, projectId: n, wsTicket: t } = e;
    p.get(l)?.(n, t);
}),
    n.d(
        l,
        {},
        {
            $c: function (e) {
                return e.trim().length >= 2;
            },
            Du: function (e) {
                return h.has(e);
            },
            Zz: function (e, l) {
                return ("guild" === e.install_scope) != (null != l);
            },
            yG: function (e, l, n) {
                let t = null,
                    _ = !1;
                return {
                    confirm: async function (v, g, k) {
                        let { name: w, copy: y } = g;
                        if (_) return null;
                        _ = !0;
                        let C = w.trim(),
                            b = !0 === y;
                        try {
                            (t?.guildId !== v || t.name !== C || t.copy !== b) &&
                                (t?.abandon(),
                                (t = (function (e, l, n, t) {
                                    let _,
                                        { name: v, copy: g } = n,
                                        { preloadPreview: k, shareTicket: w, onReserved: y } = t,
                                        C = m.intl.string(f.default.Cn8H0Y),
                                        b = C,
                                        E = null,
                                        R = null,
                                        I = !1,
                                        P = !1,
                                        S = (function (e) {
                                            if (null == e) return null;
                                            let l = i.A.getGuild(e);
                                            return null != l && (0, c.sM)(l, "ConjureRemix") ? e : null;
                                        })(l),
                                        x = (0, u.m)();
                                    p.set(x, (e, l) => {
                                        (p.delete(x),
                                            (R = e),
                                            h.add(e),
                                            (0, r.vG)(e, l),
                                            (0, a.ensureConnection)(e),
                                            y?.(e, S));
                                    });
                                    let A = (0, o.iR)({
                                        name: v,
                                        ...(null != S ? { guild_id: S } : {}),
                                        remix_source_project_id: e.id,
                                        remix_share_ticket: w,
                                        remix_copy: g,
                                        nonce: x,
                                    }).then(
                                        (e) => (
                                            p.delete(x),
                                            h.delete(e.id),
                                            null != e.remix_preview &&
                                                ((0, o.A5)(e.id, e.remix_preview), P || (_ = k?.(e))),
                                            (0, a.ensureConnection)(e.id),
                                            e
                                        ),
                                        (e) => (
                                            e instanceof d.DS && "project_limit" === e.reason && (b = (0, d.mG)(e)),
                                            p.delete(x),
                                            null != R && (h.delete(R), (0, a.Bn)(R)),
                                            null
                                        ),
                                    );
                                    return {
                                        guildId: l,
                                        name: v,
                                        copy: g,
                                        open: async function () {
                                            I = !0;
                                            let l = await A;
                                            if (null == l) return { ok: !1, message: b, kept: !1 };
                                            if (!0 !== l.remix_accepted) {
                                                var n;
                                                let t = await ((n = l.id),
                                                (E ??= (0, s.Io)(
                                                    (0, r.gA)(e.id, null != w ? { share_ticket: w } : void 0),
                                                    n,
                                                    g,
                                                ).catch(() => "rejected")));
                                                if ("unreachable" === t)
                                                    return ((E = null), (I = !1), { ok: !1, message: C, kept: !0 });
                                                if ("rejected" === t)
                                                    return (
                                                        _?.(),
                                                        (0, a.Bn)(l.id),
                                                        await (0, o.xx)(l.id).catch(() => void 0),
                                                        { ok: !1, message: C, kept: !1 }
                                                    );
                                            }
                                            return { ok: !0, projectId: l.id, guildId: S };
                                        },
                                        abandon: function () {
                                            I ||
                                                P ||
                                                ((P = !0),
                                                A.then((e) => {
                                                    (_?.(), null != e && (0, a.Bn)(e.id));
                                                }));
                                        },
                                    };
                                })(e, v, { name: C, copy: b }, { preloadPreview: l, shareTicket: n, onReserved: k })));
                            let _ = await t.open();
                            return (_.ok || _.kept || (t = null), _);
                        } finally {
                            _ = !1;
                        }
                    },
                    dismiss: () => t?.abandon(),
                };
            },
        },
    ));
