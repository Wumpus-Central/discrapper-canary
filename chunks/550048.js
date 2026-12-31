var t = l(435558),
    i = l(196765),
    a = l(855986),
    r = l(47167),
    u = l(808728),
    s = l(71393),
    o = l(576705),
    d = l(994500),
    c = l(287809),
    p = l(260498),
    f = l(426035),
    m = l(959508),
    v = l(65051),
    h = l(29790),
    g = l(782909),
    A = l(722701),
    y = l(134431),
    C = l(652215);
let w = {},
    b = (0, i.v)(() => ({ editsByProjectId: {} }));
function _(e) {
    let n = p.Ay.getProject(e);
    if (n?.install_scope !== "guild" || null == n.guild_id) return null;
    let l = s.A.getGuild(n.guild_id);
    return null != l && (0, p.PV)(n) && o.A.can(C.xBc.MANAGE_CHANNELS, l)
        ? (0, f.xI)(l.id, n.application_id)
              .filter((e) => !e.isObfuscated() && o.A.can(C.xBc.VIEW_CHANNEL, e) && o.A.can(C.xBc.MANAGE_CHANNELS, e))
              .map((e) => ({ id: e.id, name: (0, r.m1)(e, c.default, d.A) }))
        : null;
}
function P(e, n, l, t, i) {
    let a = n?.views,
        r =
            null == l
                ? null
                : new Set(
                      l.app_channels.map((e) => {
                          let { name: n } = e;
                          return (0, v.A)(n);
                      }),
                  ),
        u =
            a?.mounts.appChannels.filter((e) => {
                let { id: n, name: l } = e;
                return (
                    !t.includes(n) &&
                    (null != r ? r.has((0, v.A)(l)) : a.placed || a.renamableAppChannelIds?.includes(n))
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
        let l = i[e] ?? n,
            t = (0, v.A)(l.trim());
        return { key: e, value: l, slug: t, changed: l !== n && t !== n };
    }
    let c = s.map((e) => {
            let { id: n, name: l } = e;
            return { id: n, ...d(n, l) };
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
                return (0, v.A)(n);
            }),
        A = new Map();
    for (let e of f) {
        if (!e.changed) continue;
        let n = new Set(m);
        for (let l of f) l.key !== e.key && n.add(l.slug);
        let l = (0, g.xj)((0, h.sr)(e.value.trim(), n));
        null != l && A.set(e.key, l);
    }
    let y = f
        .filter((e) => e.changed && !A.has(e.key))
        .map((e) => ("id" in e ? { id: e.id, name: e.slug } : { from: e.proposedName, name: e.slug }));
    return { existing: c, added: p, errors: A, renames: y.length > 0 ? y : void 0, blocked: A.size > 0 };
}
l.d(
    n,
    {},
    {
        At: function (e) {
            let n = b.getState().editsByProjectId[e];
            if (null == n || 0 === Object.keys(n).length) return { renames: void 0, blocked: !1 };
            let l = p.Ay.getProject(e),
                t = A.A.getPublishStatus(e),
                i = m.A.getPending(e),
                a = (0, y.I6)(l, t, i),
                r =
                    (0, h.I8)(t?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { renames: u, blocked: s } = P(_(e), t, a, r, n);
            return { renames: u, blocked: s };
        },
        Ay: function (e, n, l, i) {
            let {
                existing: r,
                added: f,
                errors: m,
                renames: v,
                blocked: h,
            } = P(
                (0, a.bG)([p.Ay, s.A, u.A, o.A, c.default, d.A], () => _(e), [e], t.isEqual),
                n,
                l,
                i,
                b((n) => n.editsByProjectId[e] ?? w),
            );
            function g(n) {
                let { key: l, value: t } = n;
                return {
                    value: t,
                    error: m.get(l) ?? null,
                    onChange: (n) => {
                        b.setState((t) => {
                            let { editsByProjectId: i } = t;
                            return { editsByProjectId: { ...i, [e]: { ...(i[e] ?? w), [l]: n } } };
                        });
                    },
                };
            }
            return {
                existing: r.map((e) => ({ id: e.id, input: g(e) })),
                added: new Map(f.map((e) => [e.proposedName, g(e)])),
                blocked: h,
                changed: null != v && v.length > 0,
                viewPlacement: l,
                renames: v,
            };
        },
        Bl: function (e) {
            let n = b((n) => n.editsByProjectId[e] ?? w),
                l = (0, a.bG)(
                    [p.Ay, s.A, u.A, o.A, c.default, d.A],
                    () => (0 === Object.keys(n).length ? null : _(e)),
                    [e, n],
                    t.isEqual,
                ),
                i = (0, a.bG)([A.A], () => A.A.getPublishStatus(e), [e]),
                r = (0, a.bG)([p.Ay], () => p.Ay.getProject(e), [e]),
                f = (0, a.bG)([m.A], () => m.A.getPending(e), [e]);
            if (0 === Object.keys(n).length) return { changed: !1, blocked: !1 };
            let v = (0, y.I6)(r, i, f),
                g =
                    (0, h.I8)(i?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { renames: C, blocked: I } = P(l, i, v, g, n);
            return { changed: null != C && C.length > 0, blocked: I };
        },
        Hr: function (e) {
            b.setState((n) => {
                let { editsByProjectId: l } = n;
                if (!(e in l)) return { editsByProjectId: l };
                let t = { ...l };
                return (delete t[e], { editsByProjectId: t });
            });
        },
        KP: function (e) {
            let n = b.getState().editsByProjectId[e];
            if (null == n || 0 === Object.keys(n).length) return;
            let l = p.Ay.getProject(e),
                t = A.A.getPublishStatus(e),
                i = m.A.getPending(e),
                a = (0, y.I6)(l, t, i),
                r =
                    (0, h.I8)(t?.views)?.dropped.appChannels.map((e) => {
                        let { id: n } = e;
                        return n;
                    }) ?? [],
                { errors: u } = P(_(e), t, a, r, n);
            0 !== u.size &&
                b.setState((n) => {
                    let { editsByProjectId: l } = n,
                        t = l[e];
                    if (null == t) return { editsByProjectId: l };
                    let i = {};
                    for (let [e, n] of Object.entries(t)) u.has(e) || (i[e] = n);
                    let a = { ...l };
                    return (0 === Object.keys(i).length ? delete a[e] : (a[e] = i), { editsByProjectId: a });
                });
        },
    },
);
