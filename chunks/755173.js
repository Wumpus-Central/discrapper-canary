r.d(t, { A: () => E });
var n = r(435558),
    s = r(855986),
    a = r(73153),
    i = r(626584),
    l = r(863005),
    h = r(152007),
    d = r(46653),
    c = r(734057),
    u = r(287809),
    p = r(610708),
    o = r(385703),
    f = r(485389),
    A = r(857529);
class g {
    threads = new Map();
    input;
    prepareThread(e) {
        let t,
            r,
            n = c.A.getChannel(e.id) ?? e,
            s = o.A.getThreadProject(n.id),
            a = o.A.getSubconversationRelations().roots.get(n.id);
        null != a &&
            ((r = c.A.getChannel(a)),
            null != o.A.getRememberedThread(a) || (null != r && (0, A.r)(r) && h.A.hasJoined(a))) &&
            s === o.A.getThreadProject(a) &&
            (t = a);
        let i = n.isArchivedThread(),
            l = this.threads.get(n.id);
        return null != l && l.type === n.type && l.archived === i && l.projectId === s && l.sidebarParentId === t
            ? l
            : { id: n.id, type: n.type, archived: i, projectId: s, sidebarParentId: t };
    }
    readChannels() {
        let e = o.A.getChannels().flatMap((e) => {
                let { guildId: t, channelId: r } = e;
                return Object.values(l.A.getActiveJoinedThreadsForParent(t, r)).map((e) => {
                    let { channel: t } = e;
                    return t;
                });
            }),
            t = o.A.getRememberedThreads()
                .filter((e) => {
                    let { guildId: t, parentId: r } = e;
                    return (0, A.c)(t, r);
                })
                .flatMap((e) => {
                    let { id: t } = e,
                        r = c.A.getChannel(t);
                    return null == r || r.isArchivedThread() ? [] : [r];
                });
        return new Map([...e, ...t].map((e) => [e.id, e]));
    }
    capture() {
        let e = this.readChannels(),
            t = !1;
        for (let [r, n] of e) {
            let e = this.prepareThread(n);
            e !== this.threads.get(r) && (this.threads.set(r, e), (t = !0));
        }
        for (let r of this.threads.keys()) e.has(r) || (this.threads.delete(r), (t = !0));
        let r = o.A.getProjects().map((e) => {
                let { id: t, name: r, archivedAt: n } = e;
                return { id: t, name: r, archivedAt: n };
            }),
            s = o.A.getThreadOrder(),
            a = this.input,
            i = null != a && (0, n.isEqual)(r, a.projects),
            l = null != a && (0, n.isEqual)(s, a.order);
        if (null != a && !t && i && l) return a;
        let h = {
            projects: i ? a.projects : r,
            order: l ? a.order : [...s],
            threads: t || null == a ? [...this.threads.values()] : a.threads,
        };
        return ((this.input = h), h);
    }
}
var m = r(873298);
function C(e, t, r) {
    let n = new Map(e.order.map((e, t) => [e, t])),
        s = e.projects.filter((e) => t || null == e.archivedAt),
        a = new Set(
            s.map((e) => {
                let { id: t } = e;
                return t;
            }),
        ),
        i = e.threads
            .filter(
                (e) => !e.archived && (!r || null == e.sidebarParentId) && (null == e.projectId || a.has(e.projectId)),
            )
            .sort((e, t) => {
                let r = n.get(e.id) ?? Number.MAX_SAFE_INTEGER,
                    s = n.get(t.id) ?? Number.MAX_SAFE_INTEGER;
                return r !== s ? r - s : t.id.localeCompare(e.id);
            });
    return Object.fromEntries([
        ...s.map((e, t) => {
            let { id: r, name: n } = e;
            return [r, { id: r, nickname: n, type: m.Ip.CATEGORY, order: t, parentId: null }];
        }),
        ...i.map((e, t) => [
            e.id,
            {
                id: e.id,
                nickname: null,
                type: m.Ip.REFERENCE_ORIGINAL,
                channelType: e.type,
                order: t,
                parentId: e.projectId,
            },
        ]),
    ]);
}
let v = new i.A("CapChannelReferenceStore"),
    I = {};
class y extends s.Ay.Store {
    static displayName = "CapChannelReferenceStore";
    initialize() {
        ((this.source = new g()),
            (this.access = void 0),
            (this.accountId = void 0),
            (this.inputs = void 0),
            (this.references = [I, I, I, I]),
            this.waitFor(d.default, l.A, h.A, c.A, u.default, o.A),
            this.syncWith(
                [l.A, h.A, c.A, o.A],
                (0, p.N_)("CapChannelReferenceStore", () => this.prepare()),
            ),
            this.syncWith(
                [d.default, u.default],
                (0, p.N_)("CapChannelReferenceStore", () => this.prepare("account")),
            ),
            this.prepare());
    }
    prepare() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "references";
        try {
            let t = d.default.getId() ?? u.default.getCurrentUser()?.id,
                r = (0, f.L)();
            if ("account" === e && t === this.accountId && r === this.access) return !1;
            this.access = r;
            let s = !1;
            if (
                (t !== this.accountId || !r) &&
                ((s = this.references.some((e) => Object.keys(e).length > 0)),
                (this.accountId = t),
                (this.source = new g()),
                (this.inputs = void 0),
                (this.references = [I, I, I, I]),
                !r)
            )
                return s;
            let a = this.source.capture();
            if (a === this.inputs) return s;
            let i = [C(a, !1, !1), C(a, !1, !0), C(a, !0, !1), C(a, !0, !0)],
                l = s;
            return (
                (this.references = i.map((e, t) =>
                    (0, n.isEqual)(e, this.references[t]) ? this.references[t] : ((l = !0), e),
                )),
                (this.inputs = a),
                l
            );
        } catch (e) {
            return (
                v.error("Unable to prepare channel references", e),
                (this.source = new g()),
                (this.inputs = void 0),
                (this.references = [I, I, I, I]),
                !0
            );
        }
    }
    getReferences() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.references[2 * !!e + +!!t];
    }
}
let E = new y(a.h);
