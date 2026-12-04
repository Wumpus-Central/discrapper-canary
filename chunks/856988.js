n(321073);
var i = n(115560),
    r = n(190488),
    l = n(5463),
    s = n(897720),
    a = n(644434),
    o = n(652215);
function d(e, t) {
    return null != e && Number.isFinite(e.width) && Number.isFinite(e.height) && e.width > 0 && e.height > 0
        ? { width: Math.round(e.width) + a.GY.width, height: Math.round(e.height) + a.GY.height }
        : t;
}
function u(e, t) {
    return d(e.overlay_widget?.min_size, t.minSize);
}
function c(e, t) {
    return (0, r.j)(t) && null != t.guild_id
        ? { applicationId: e, projectId: t.id, guildId: t.guild_id }
        : { applicationId: e, projectId: t.id };
}
n.d(
    t,
    {},
    {
        P$: function (e) {
            return (
                0 === e.create.length &&
                0 === e.deleteWidgetIds.length &&
                0 === e.metaUpdates.length &&
                0 === e.minSizeUpdates.length
            );
        },
        c3: function (e) {
            let {
                    layoutId: t,
                    listed: n,
                    existing: r,
                    layoutSize: a,
                    defaultSettings: h,
                    removable: m,
                    createId: g = i.A,
                } = e,
                p = { create: [], deleteWidgetIds: [], metaUpdates: [], minSizeUpdates: [] },
                f = new Map();
            for (let e of n) {
                let t = e.application_id;
                f.has(t) || f.set(t, e);
            }
            let x = new Set();
            for (let e of r) {
                if (!(0, s.Du)(e)) {
                    p.deleteWidgetIds.push(e.id);
                    continue;
                }
                let { applicationId: t, projectId: n, guildId: i } = e.meta,
                    r = f.get(t);
                if (x.has(t)) {
                    p.deleteWidgetIds.push(e.id);
                    continue;
                }
                if (null == r) {
                    (null != i ? m.server : m.owned) && p.deleteWidgetIds.push(e.id);
                    continue;
                }
                x.add(t);
                let l = c(t, r);
                (n !== l.projectId || i !== l.guildId) && p.metaUpdates.push({ widgetId: e.id, meta: l });
                let a = u(r, h);
                (e.minSize.width !== a.width || e.minSize.height !== a.height) &&
                    p.minSizeUpdates.push({ widgetId: e.id, minSize: a });
            }
            let A = x.size;
            for (let [e, n] of f) {
                if (x.has(e)) continue;
                let {
                    anchor: i,
                    size: r,
                    minSize: s,
                } = (function (e, t, n, i) {
                    let r = u(e, i),
                        s = d(
                            e.overlay_widget?.default_size,
                            (function (e) {
                                let { width: t, height: n } = e.size;
                                return {
                                    width: "number" == typeof t ? t : e.minSize.width,
                                    height: "number" == typeof n ? n : e.minSize.height,
                                };
                            })(i),
                        ),
                        a = Math.max(s.width, r.width),
                        o = Math.max(s.height, r.height);
                    if (n.width <= 0 || n.height <= 0)
                        return { anchor: i.anchor, size: { width: a, height: o }, minSize: r };
                    ((a = Math.min(a, n.width)), (o = Math.min(o, n.height)));
                    let c = 24 * t,
                        h = Math.max(0, Math.min((n.width - a) / 2 + c, n.width - a)),
                        m = Math.max(0, Math.min(0.15 * n.height + c, n.height - o));
                    return { anchor: (0, l.NO)({ top: m, left: h }, n), size: { width: a, height: o }, minSize: r };
                })(n, A, a, h);
                (A++,
                    p.create.push({
                        id: g(),
                        layoutId: t,
                        type: o.uss.CONJURE,
                        anchor: i,
                        size: (0, l.R9)({ fixed: !0, ...r }, a),
                        minSize: s,
                        pinned: h.pinned,
                        meta: c(e, n),
                    }));
            }
            return p;
        },
    },
);
