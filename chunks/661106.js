var t = n(73153),
    u = n(195880),
    i = n(71393),
    r = n(540665),
    a = n(382541),
    d = n(233470);
n(951178);
var o = n(246338),
    c = n(525530),
    s = n(258576),
    f = n(792996);
let p = new Map(),
    m = new Set();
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
                return m.has(e);
            },
            Zz: function (e, l) {
                return ("guild" === e.install_scope) != (null != l);
            },
            yG: function (e, l, n) {
                let t = null,
                    h = !1;
                return {
                    confirm: async function (_, v, g) {
                        let { name: k, copy: w } = v;
                        if (h) return null;
                        h = !0;
                        let y = k.trim(),
                            C = !0 === w;
                        try {
                            (t?.guildId !== _ || t.name !== y || t.copy !== C) &&
                                (t?.abandon(),
                                (t = (function (e, l, n, t) {
                                    let h,
                                        { name: _, copy: v } = n,
                                        { preloadPreview: g, shareTicket: k, onReserved: w } = t,
                                        y = f.intl.string(s.default.Cn8H0Y),
                                        C = null,
                                        b = null,
                                        E = !1,
                                        R = !1,
                                        I = (function (e) {
                                            if (null == e) return null;
                                            let l = i.A.getGuild(e);
                                            return null != l && (0, o.sM)(l, "ConjureRemix") ? e : null;
                                        })(l),
                                        P = (0, u.m)();
                                    p.set(P, (e, l) => {
                                        (p.delete(P),
                                            (b = e),
                                            m.add(e),
                                            (0, a.vG)(e, l),
                                            (0, r.ensureConnection)(e),
                                            w?.(e, I));
                                    });
                                    let x = (0, d.iR)({
                                        name: _,
                                        ...(null != I ? { guild_id: I } : {}),
                                        remix_source_project_id: e.id,
                                        remix_share_ticket: k,
                                        remix_copy: v,
                                        nonce: P,
                                    }).then(
                                        (e) => (
                                            p.delete(P),
                                            m.delete(e.id),
                                            null != e.remix_preview &&
                                                ((0, d.A5)(e.id, e.remix_preview), R || (h = g?.(e))),
                                            (0, r.ensureConnection)(e.id),
                                            e
                                        ),
                                        () => (p.delete(P), null != b && (m.delete(b), (0, r.Bn)(b)), null),
                                    );
                                    return {
                                        guildId: l,
                                        name: _,
                                        copy: v,
                                        open: async function () {
                                            E = !0;
                                            let l = await x;
                                            if (null == l) return { ok: !1, message: y, kept: !1 };
                                            if (!0 !== l.remix_accepted) {
                                                var n;
                                                let t = await ((n = l.id),
                                                (C ??= (0, c.Io)(
                                                    (0, a.gA)(e.id, null != k ? { share_ticket: k } : void 0),
                                                    n,
                                                    v,
                                                ).catch(() => "rejected")));
                                                if ("unreachable" === t)
                                                    return ((C = null), (E = !1), { ok: !1, message: y, kept: !0 });
                                                if ("rejected" === t)
                                                    return (
                                                        h?.(),
                                                        (0, r.Bn)(l.id),
                                                        await (0, d.xx)(l.id).catch(() => void 0),
                                                        { ok: !1, message: y, kept: !1 }
                                                    );
                                            }
                                            return { ok: !0, projectId: l.id, guildId: I };
                                        },
                                        abandon: function () {
                                            E ||
                                                R ||
                                                ((R = !0),
                                                x.then((e) => {
                                                    (h?.(), null != e && (0, r.Bn)(e.id));
                                                }));
                                        },
                                    };
                                })(e, _, { name: y, copy: C }, { preloadPreview: l, shareTicket: n, onReserved: g })));
                            let h = await t.open();
                            return (h.ok || h.kept || (t = null), h);
                        } finally {
                            h = !1;
                        }
                    },
                    dismiss: () => t?.abandon(),
                };
            },
        },
    ));
