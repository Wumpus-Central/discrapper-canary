n.d(t, { computeCapChannelList: () => B, o: () => W });
var r = n(582128),
    o = n(435558),
    a = n(873298),
    i = n(646514);
n(791513);
var l = n(863005),
    s = n(95701),
    _ = n(734057),
    c = n(610708),
    d = n(385703),
    p = n(881770),
    u = n(755173),
    m = n(371311),
    g = n(655130);
n(996808);
var h = n(337081);
n(321073);
var x = n(152007),
    C = n(945886),
    f = n(576705),
    b = n(217366),
    v = n(309010),
    A = n(543465);
n(886707);
let I = { isEmpty: () => !0, getRows: () => [], getRow: () => null };
class y {
    records;
    isCollapsed;
    isMuted;
    position = 0;
    rows = [];
    constructor(e, t, n) {
        ((this.records = e), (this.isCollapsed = t), (this.isMuted = n));
    }
    getChannelRecords() {
        return this.records;
    }
    getShownChannelIds() {
        return this.records.map((e) => e.id);
    }
    getShownChannelAndThreadIds() {
        return this.getShownChannelIds();
    }
    isEmpty() {
        return 0 === this.records.length;
    }
}
var k = n(652215);
let w = [_.A, C.A, f.A, b.Ay, v.Ay, x.A, A.Ay];
function S(e, t, n, r) {
    let o = new y(
        e.map((e) => {
            let { record: t } = e;
            return t;
        }),
        t,
        n,
    );
    return (
        (o.rows = (function (e, t, n) {
            if (e.isCollapsed) return [];
            let r = v.Ay.getChannelId(),
                o = v.Ay.getVoiceChannelId(),
                a = [];
            for (let { source: i, record: l, reference: s } of t) {
                if (!f.A.can(k.xBc.VIEW_CHANNEL, i)) continue;
                let t = i.isThread() ? x.A.isMuted(i.id) : A.Ay.isChannelMuted(i.guild_id, i.id),
                    _ = r === i.id || o === i.id || b.Ay.getMentionCount(i.id) > 0;
                (n && t && !_) ||
                    a.push({
                        id: l.id,
                        record: l,
                        category: e,
                        position: s.order,
                        threadIds: [],
                        threadCount: 0,
                        isCollapsed: C.A.isCollapsed(l.id),
                        isMuted: t,
                        isFirstVoiceChannel: !1,
                        subtitle: null,
                    });
            }
            return a;
        })(o, e, r)),
        o
    );
}
var T = n(47167),
    L = n(994500),
    j = n(287809);
let D = new WeakMap();
var E = n(902168);
n(83766);
let R = [...w, l.A, u.A, d.A, g.A],
    N = new WeakMap();
function B(e, t) {
    var n;
    let r,
        o,
        l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        c = (0, m.G)(e.trim().length > 0, 0 === e.trim().length),
        u = {
            ...(function (e, t) {
                let n = t.trim().toLocaleLowerCase();
                if (0 === n.length) return e;
                let r = Object.values(e).filter((t) => {
                        let r = _.A.getChannel(t.id),
                            o = t.nickname ?? (null != r ? (0, T.m1)(r, j.default, L.A) : ""),
                            a = null != t.parentId ? e[t.parentId]?.nickname : "Chats";
                        return o.toLocaleLowerCase().includes(n) || a?.toLocaleLowerCase().includes(n);
                    }),
                    o = new Set(
                        r.map((e) => {
                            let { parentId: t } = e;
                            return t;
                        }),
                    );
                return Object.fromEntries(
                    Object.entries(e).filter((e) => {
                        let [t, n] = e;
                        return r.includes(n) || o.has(t);
                    }),
                );
            })(c, e),
        };
    if (0 === e.trim().length && (0, p.qv)("project:all", d.A.isProjectsSectionCollapsed()))
        for (let e of Object.values(u)) (e.type === a.Ip.CATEGORY || null != e.parentId) && delete u[e.id];
    if (e.trim().length > 0)
        for (let t of Object.values(c)) t.type === a.Ip.CATEGORY && (0, E.r)(t.id, e).length > 0 && (u[t.id] = t);
    let g =
            ((r = (n = (function (e) {
                let { categoryRecords: t = {}, isCategoryCollapsed: n = () => !1 } =
                        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = (function (e) {
                        let t = new Map();
                        for (let n of Object.values(e).sort((e, t) => e.order - t.order)) {
                            if (n.type === a.Ip.CATEGORY) continue;
                            let r = _.A.getChannel(n.id);
                            if (null == r) continue;
                            let o = n.parentId,
                                i = null != o && e[o]?.type === a.Ip.CATEGORY ? o : null,
                                l = (0, s.createChannelRecord)({
                                    ...r.toJS(),
                                    parent_id: i ?? r.parent_id ?? null,
                                    position: n.order,
                                });
                            null != n.nickname && (l.name = n.nickname);
                            let c = t.get(i) ?? [];
                            (c.push({ source: r, record: l, reference: n }), t.set(i, c));
                        }
                        return t;
                    })(e),
                    o = A.Ay.isGuildCollapsed("@cap"),
                    i = S(r.get(null) ?? [], n(null), !1, o),
                    l = Object.values(e)
                        .filter((e) => e.type === a.Ip.CATEGORY)
                        .sort((e, t) => e.order - t.order)
                        .map((e) => {
                            let a =
                                t[e.id] ??
                                (0, s.createChannelRecord)({
                                    id: e.id,
                                    name: e.nickname ?? "",
                                    type: k.rbe.GUILD_CATEGORY,
                                    guild_id: "@cap",
                                });
                            return Object.assign(S(r.get(e.id) ?? [], n(e.id), A.Ay.isChannelMuted("@cap", e.id), o), {
                                id: e.id,
                                record: a,
                            });
                        }),
                    c = 0;
                for (let e of [i, ...l]) for (let t of ((e.position = c += 1), e.rows)) t.position = c += 1;
                return (function (e) {
                    let t = new Map(),
                        n = new Map(),
                        r = e.getSections();
                    for (let o = 4; o < r.length; o++)
                        for (let a = 0; a < r[o]; a++) {
                            let r = e.getChannelFromSectionRow(o, a)?.channel;
                            if (null == r) continue;
                            let i = t.get(r.id) ?? [];
                            (i.push({ section: o, row: a }), t.set(r.id, i));
                            let l = new Set();
                            for (let [e, t] of r.threadIds.entries()) {
                                if (t === r.id || l.has(t)) continue;
                                l.add(t);
                                let i = n.get(t) ?? [];
                                (i.push({ section: o, row: a, threadOffset: e }), n.set(t, i));
                            }
                        }
                    let o = new Map();
                    for (let e of new Set([...t.keys(), ...n.keys()]))
                        o.set(e, [...(t.get(e) ?? []), ...(n.get(e) ?? [])]);
                    return {
                        ...e,
                        getSectionRowsFromChannel: (e) => (null == e ? [] : (o.get(e)?.map((e) => ({ ...e })) ?? [])),
                    };
                })({
                    id: "@cap",
                    hideMutedChannels: o,
                    favoritesSectionNumber: 2,
                    recentsSectionNumber: 3,
                    voiceChannelsSectionNumber: -1,
                    ...(function (e, t) {
                        function n(n) {
                            return 4 === n ? e : (t[n - 5] ?? null);
                        }
                        return {
                            getSections() {
                                let n = [];
                                for (let [r, o] of ((n[0] = 0),
                                (n[1] = 0),
                                (n[2] = 0),
                                (n[3] = 0),
                                (n[4] = e.rows.length),
                                t.entries()))
                                    n[5 + r] = Math.max(1, o.rows.length);
                                return n;
                            },
                            isPlaceholderRow: (e, t) => !(e < 5) && 0 === t && n(e)?.rows.length === 0,
                            getCategoryFromSection: n,
                            getNamedCategoryFromSection: (e) => t[e - 5] ?? null,
                            getChannelFromSectionRow(e, t) {
                                let r = n(e),
                                    o = r?.rows[t];
                                return null == r || null == o ? null : { category: r, channel: o };
                            },
                        };
                    })(i, l),
                    ...(function (e) {
                        let t = new Map();
                        for (let n of e) for (let e of n.rows) t.set(e.id, e);
                        return {
                            getSectionRowsFromChannel(t) {
                                if (null == t) return [];
                                let n = [];
                                for (let [r, o] of e.entries())
                                    for (let [e, a] of o.rows.entries())
                                        a.id === t && n.push({ section: 4 + r, row: e });
                                return n;
                            },
                            getChannels(e) {
                                let n = [];
                                for (let r of e) {
                                    let e = t.get(r);
                                    null != e && n.push(e);
                                }
                                return n;
                            },
                            getChannel: (e) => t.get(e) ?? null,
                            forEachShownChannel(t) {
                                for (let n of e) for (let e of n.rows) t(e.record);
                            },
                            forEachChannel(t) {
                                for (let n of e) for (let e of n.records) t(e);
                            },
                        };
                    })([i, ...l]),
                    getGuildActionSection: () => I,
                    getChannelNoticeSection: () => I,
                    getFirstVoiceChannel: () => null,
                    getSlicedChannels: (e) => [[], e, []],
                });
            })(u, {
                isCategoryCollapsed: (t) =>
                    0 === e.trim().length && (0, p.qv)(`project:${t ?? "uncategorized"}`, d.A.isProjectCollapsed(t)),
                categoryRecords: Object.fromEntries(
                    d.A.getProjects()
                        .filter((t) => e.trim().length > 0 || null == t.archivedAt)
                        .map((e) => {
                            let t;
                            return [
                                e.id,
                                ((null == (t = N.get(e)) || t.name !== e.name) &&
                                    ((t = {
                                        name: e.name,
                                        record: (0, s.createChannelRecord)({
                                            id: e.id,
                                            name: e.name,
                                            guild_id: "@cap",
                                            type: k.rbe.GUILD_CATEGORY,
                                        }),
                                    }),
                                    N.set(e, t)),
                                t.record),
                            ];
                        }),
                ),
            })).getSections.bind(n)),
            (o = n.isPlaceholderRow.bind(n)),
            {
                ...n,
                getSections(e) {
                    let t = r(e);
                    return ((t[4] = Math.max(1, t[4])), t);
                },
                isPlaceholderRow: (e, t) => (4 === e && 0 === t ? null == n.getChannelFromSectionRow(e, t) : o(e, t)),
            }),
        x = new Map();
    for (let t of g.getSections().keys()) {
        let n = g.getCategoryFromSection(t);
        if (null == n || (n.isCollapsed && 0 === e.trim().length)) continue;
        let r = g.getNamedCategoryFromSection(t)?.id ?? null;
        x.has(r) || x.set(r, (0, E.r)(r, e).length);
    }
    return (
        (g.getSectionHeaderHeight = (e, t) => {
            if (4 === e) return "compact" === t ? 32 : 40;
        }),
        (g.getSectionFooterHeight = (n) => {
            let r = g.getCategoryFromSection(n);
            if (null == r) return 0;
            let o = g.getNamedCategoryFromSection(n)?.id ?? null,
                a = null == o ? ("compact" === t ? 32 : 40) : 0,
                s = l && null != o ? 3 * i.A.space.SPACE_XXS.resolve({ density: t }) : 0;
            if (r.isCollapsed && 0 === e.trim().length) return a + s;
            let _ = x.get(o) ?? 0;
            return 0 === _
                ? a + s + 32 * (null == o)
                : a + s + 32 + (e.trim().length > 0 || h.A.getState().projects[o ?? "uncategorized"] ? 32 * _ : 0);
        }),
        (function (e, t, n) {
            let r = 0;
            for (let [o, i] of e.getSections().entries()) {
                let l = e.getCategoryFromSection(o);
                if (null == l) continue;
                l.position = ++r;
                let s = e.getNamedCategoryFromSection(o)?.id ?? null,
                    _ = new Map(
                        Object.values(t)
                            .filter((e) => e.type !== a.Ip.CATEGORY && e.parentId === s)
                            .sort((e, t) => e.order - t.order)
                            .map((e) => {
                                let { id: t } = e;
                                return [t, ++r];
                            }),
                    );
                for (let r = 0; r < i; r++) {
                    if (e.isPlaceholderRow(o, r)) continue;
                    let a = e.getChannelFromSectionRow(o, r)?.channel;
                    if (null == a) continue;
                    a.position = _.get(a.id) ?? a.position;
                    let i = t[a.id],
                        l = n(a.id);
                    if (null == l || null == i) continue;
                    let s = D.get(l);
                    null != s && s.order === i.order && s.parentId === i.parentId && s.nickname === i.nickname
                        ? (a.record = s.record)
                        : D.set(l, { record: a.record, order: i.order, parentId: i.parentId, nickname: i.nickname });
                }
            }
            return e;
        })(g, u, (e) => _.A.getChannel(e))
    );
}
function W() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "default",
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        [a, i] = r.useState(() => B(e, t, n));
    return (
        r.useEffect(() => {
            let r = (0, o.throttle)(
                (0, c.N_)("Cap sidebar", () => i(B(e, t, n))),
                100,
            );
            (r(), R.forEach((e) => e.addChangeListener(r)));
            let a = (0, c.N_)("Cap sidebar", () => {
                    (r.cancel(), i(B(e, t, n)));
                }),
                l = h.A.subscribe(a),
                s = (0, p.oQ)(a, "project:"),
                _ = (0, p.oQ)(a, "followups:");
            return () => {
                (r.cancel(), l(), s(), _(), R.forEach((e) => e.removeChangeListener(r)));
            };
        }, [e, t, n]),
        a
    );
}
