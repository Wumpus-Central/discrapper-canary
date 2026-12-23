var l = t(435558),
    i = t(196765),
    a = t(855986),
    r = t(47167),
    u = t(808728),
    s = t(71393),
    o = t(576705),
    d = t(994500),
    c = t(287809),
    p = t(260498),
    f = t(426035),
    m = t(959508),
    g = t(65051),
    h = t(29790),
    v = t(782909),
    A = t(722701),
    y = t(134431),
    C = t(652215);
let b = 221552 == t.j ? {} : null,
    w = (0, i.v)(() => ({ editsByProjectId: {} }));
function P(e) {
    let n = p.Ay.getProject(e);
    if (n?.install_scope !== "guild" || null == n.guild_id) return null;
    let t = s.A.getGuild(n.guild_id);
    return null != t && (0, p.PV)(n) && o.A.can(C.xBc.MANAGE_CHANNELS, t)
        ? (0, f.xI)(t.id, n.application_id)
              .filter((e) => !e.isObfuscated() && o.A.can(C.xBc.VIEW_CHANNEL, e) && o.A.can(C.xBc.MANAGE_CHANNELS, e))
              .map((e) => ({ id: e.id, name: (0, r.m1)(e, c.default, d.A) }))
        : null;
}
function _(e, n, t, l, i) {
    let a = n?.views,
        r =
            null == t
                ? null
                : new Set(
                      t.app_channels.map((e) => {
                          let { name: n } = e;
                          return (0, g.A)(n);
                      }),
                  ),
        u =
            a?.mounts.appChannels.filter((e) => {
                let { id: n, name: t } = e;
                return (
                    !l.includes(n) &&
                    (null != r ? r.has((0, g.A)(t)) : a.placed || a.renamableAppChannelIds?.includes(n))
                );
            }) ?? [],
        s =
            e?.filter((e) => {
                let { id: n } = e;
                return a?.renamableAppChannelIds?.includes(n) && u.some((e) => e.id === n);
            }) ?? [],
        o =
            null == e || null == a || 0 === a.views.length
                ? []
                : (n?.newAppChannels ?? []).filter((e) => null == r || r.has(e));
    function d(e, n) {
        let t = i[e] ?? n,
            l = (0, g.A)(t.trim());
        return { key: e, value: t, slug: l, changed: t !== n && l !== n };
    }
    let c = s.map((e) => {
            let { id: n, name: t } = e;
            return { id: n, ...d(n, t) };
        }),
        p = o.map((e) => ({ proposedName: e, ...d(`added:${e}`, e) })),
        f = [...c, ...p],
        m = u
            .filter((e) => {
                let { id: n } = e;
                return !c.some((e) => e.id === n);
            })
            .map((e) => {
                let { name: n } = e;
                return (0, g.A)(n);
            }),
        A = new Map();
    for (let e of f) {
        if (!e.changed) continue;
        let n = new Set(m);
        for (let t of f) t.key !== e.key && n.add(t.slug);
        let t = (0, v.xj)((0, h.sr)(e.value.trim(), n));
        null != t && A.set(e.key, t);
    }
    let y = f
        .filter((e) => e.changed && !A.has(e.key))
        .map((e) => ("id" in e ? { id: e.id, name: e.slug } : { from: e.proposedName, name: e.slug }));
    return { existing: c, added: p, errors: A, renames: y.length > 0 ? y : void 0, blocked: A.size > 0 };
}
t.d(
    n,
    {},
    {
        At: function (e) {
            let n = w.getState().editsByProjectId[e];
            if (null == n || 0 === Object.keys(n).length) return { renames: void 0, blocked: !1 };
            let t = p.Ay.getProject(e),
                l = A.A.getPublishStatus(e),
                i = m.A.getPending(e),
                a = (0, y.I6)(t, l, i),
                r =
                    (0, h.I8)(l?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { renames: u, blocked: s } = _(P(e), l, a, r, n);
            return { renames: u, blocked: s };
        },
        Ay: function (e, n, t, i) {
            let {
                existing: r,
                added: f,
                errors: m,
                renames: g,
                blocked: h,
            } = _(
                (0, a.bG)([p.Ay, s.A, u.A, o.A, c.default, d.A], () => P(e), [e], l.isEqual),
                n,
                t,
                i,
                w((n) => n.editsByProjectId[e] ?? b),
            );
            function v(n) {
                let { key: t, value: l } = n;
                return {
                    value: l,
                    error: m.get(t) ?? null,
                    onChange: (n) => {
                        w.setState((l) => {
                            let { editsByProjectId: i } = l;
                            return { editsByProjectId: { ...i, [e]: { ...(i[e] ?? b), [t]: n } } };
                        });
                    },
                };
            }
            return {
                existing: r.map((e) => ({ id: e.id, input: v(e) })),
                added: new Map(f.map((e) => [e.proposedName, v(e)])),
                blocked: h,
                changed: null != g && g.length > 0,
                viewPlacement: t,
                renames: g,
            };
        },
        Bl: function (e) {
            let n = w((n) => n.editsByProjectId[e] ?? b),
                t = (0, a.bG)(
                    [p.Ay, s.A, u.A, o.A, c.default, d.A],
                    () => (0 === Object.keys(n).length ? null : P(e)),
                    [e, n],
                    l.isEqual,
                ),
                i = (0, a.bG)([A.A], () => A.A.getPublishStatus(e), [e]),
                r = (0, a.bG)([p.Ay], () => p.Ay.getProject(e), [e]),
                f = (0, a.bG)([m.A], () => m.A.getPending(e), [e]);
            if (0 === Object.keys(n).length) return { changed: !1, blocked: !1 };
            let g = (0, y.I6)(r, i, f),
                v =
                    (0, h.I8)(i?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { renames: C, blocked: I } = _(t, i, g, v, n);
            return { changed: null != C && C.length > 0, blocked: I };
        },
        Hr: function (e) {
            w.setState((n) => {
                let { editsByProjectId: t } = n;
                if (!(e in t)) return { editsByProjectId: t };
                let l = { ...t };
                return (delete l[e], { editsByProjectId: l });
            });
        },
        KP: function (e) {
            let n = w.getState().editsByProjectId[e];
            if (null == n || 0 === Object.keys(n).length) return;
            let t = p.Ay.getProject(e),
                l = A.A.getPublishStatus(e),
                i = m.A.getPending(e),
                a = (0, y.I6)(t, l, i),
                r =
                    (0, h.I8)(l?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { errors: u } = _(P(e), l, a, r, n);
            0 !== u.size &&
                w.setState((n) => {
                    let { editsByProjectId: t } = n,
                        l = t[e];
                    if (null == l) return { editsByProjectId: t };
                    let i = {};
                    for (let [e, n] of Object.entries(l)) u.has(e) || (i[e] = n);
                    let a = { ...t };
                    return (0 === Object.keys(i).length ? delete a[e] : (a[e] = i), { editsByProjectId: a });
                });
        },
    },
);
