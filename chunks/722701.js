var i = n(855986),
    r = n(52133),
    a = n(73153),
    s = n(260498),
    l = n(612210);
let o = new Map(),
    d = new Set(),
    c = new Map(),
    u = new Map(),
    _ = new Map(),
    E = new Map(),
    A = new Map(),
    f = new Set(),
    h = [];
class I extends i.Ay.Store {
    initialize() {
        this.waitFor(s.Ay);
    }
    getPublishStatus(e) {
        return o.get(e) ?? null;
    }
    isProjectPublishing(e) {
        return d.has(e);
    }
    getPublishApprovalUrl(e) {
        return c.get(e) ?? null;
    }
    getPublishProgress(e) {
        return u.get(e) ?? null;
    }
    getSafetyRecheck(e) {
        return A.get(e) ?? null;
    }
    getPublishAdds(e) {
        return E.get(e) ?? null;
    }
    getPublishFailure(e) {
        return _.get(e) ?? null;
    }
    isAppChannelPending(e) {
        return f.has(e);
    }
}
let p = [],
    m = [],
    g = [],
    T = new I(a.h, {
        LOGOUT: function () {
            if (
                0 === o.size &&
                0 === d.size &&
                0 === c.size &&
                0 === u.size &&
                0 === _.size &&
                0 === E.size &&
                0 === A.size &&
                0 === f.size
            )
                return !1;
            (o.clear(), d.clear(), c.clear(), u.clear(), _.clear(), E.clear(), A.clear(), f.clear());
        },
        CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
            let t = !1;
            for (let e of o.keys()) null == s.Ay.getProject(e) && (o.delete(e), (t = !0));
            for (let e of c.keys()) null == s.Ay.getProject(e) && (c.delete(e), (t = !0));
            for (let e of u.keys()) null == s.Ay.getProject(e) && (u.delete(e), (t = !0));
            for (let e of _.keys()) null == s.Ay.getProject(e) && (_.delete(e), (t = !0));
            if (!t) return !1;
        },
        CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
            var t;
            let {
                    projectId: n,
                    publishState: i,
                    surface: a,
                    previewAppChannels: s,
                    newAppChannels: A = m,
                    previewDevicePermissions: f = p,
                    publishedRevision: I = null,
                    publishedAt: T = null,
                    publishing: S = !1,
                    patchNotesSent: N,
                    newUiUnpublished: C = !1,
                    safetyHold: O = !1,
                    views: R = null,
                    pendingChangesSummary: y = g,
                    pendingChangesSummaryLoading: L = !1,
                } = e,
                b = !S && c.delete(n),
                D = !S && u.delete(n),
                v = !S && !d.has(n) && E.delete(n),
                P = o.get(n),
                M = (S || (null != P && P.publishedRevision !== I)) && _.delete(n),
                U =
                    null == N ||
                    ((t = P?.patchNotesSent ?? h),
                    t.length === N.length &&
                        t.every(
                            (e, t) => e.publishedRevision === N[t].publishedRevision && e.messageId === N[t].messageId,
                        ))
                        ? (P?.patchNotesSent ?? h)
                        : N;
            if (
                !b &&
                !D &&
                !v &&
                !M &&
                P?.publishState === i &&
                P.surface === a &&
                (0, r.v)(P.previewAppChannels, s) &&
                (0, r.v)(P.newAppChannels ?? m, A) &&
                (0, r.v)(P.previewDevicePermissions ?? p, f) &&
                P.publishedRevision === I &&
                P.publishedAt === T &&
                P.publishing === S &&
                P.patchNotesSent === U &&
                P.newUiUnpublished === C &&
                (P.safetyHold ?? !1) === O &&
                (0, l.t)(P.views ?? null, R) &&
                (0, r.v)(P.pendingChangesSummary ?? g, y) &&
                (P.pendingChangesSummaryLoading ?? !1) === L
            )
                return !1;
            o.set(n, {
                publishState: i,
                surface: a,
                previewAppChannels: s,
                newAppChannels: A,
                previewDevicePermissions: f,
                publishedRevision: I,
                publishedAt: T,
                publishing: S,
                patchNotesSent: U,
                newUiUnpublished: C,
                safetyHold: O,
                views: R,
                pendingChangesSummary: y,
                pendingChangesSummaryLoading: L,
            });
        },
        CONJURE_PROJECT_PUBLISH_START: function (e) {
            let { projectId: t, adds: n } = e;
            (d.add(t), _.delete(t), null == n ? E.delete(t) : E.set(t, n));
        },
        CONJURE_PROJECT_PUBLISH_SETTLE: function (e) {
            let { projectId: t } = e,
                n = d.delete(t),
                i = o.get(t)?.publishing !== !0,
                r = i && u.delete(t),
                a = i && E.delete(t);
            return n || r || a;
        },
        CONJURE_PROJECT_PUBLISH_FAILED: function (e) {
            let { projectId: t, message: n } = e;
            if (_.get(t) === n) return !1;
            _.set(t, n);
        },
        CONJURE_PROJECT_PUBLISH_APPROVAL: function (e) {
            let { projectId: t, approvalUrl: n } = e;
            return null == n ? c.delete(t) : c.get(t) !== n && void c.set(t, n);
        },
        CONJURE_PROJECT_SAFETY_RECHECK: function (e) {
            let { projectId: t, recheck: n } = e;
            if (null == n) return A.delete(t);
            A.set(t, n);
        },
        CONJURE_PROJECT_PUBLISH_PROGRESS: function (e) {
            let { projectId: t, progress: n } = e;
            if (u.get(t)?.stage === n.stage) return !1;
            u.set(t, n);
        },
        CONJURE_PROJECT_APP_CHANNEL_PENDING: function (e) {
            let { projectId: t, pending: n } = e;
            if (f.has(t) === n) return !1;
            n ? f.add(t) : f.delete(t);
        },
        CONJURE_PROJECT_PATCH_NOTES_SENT: function (e) {
            let { projectId: t, sent: n } = e,
                i = o.get(t);
            if (null == i) return !1;
            o.set(t, {
                ...i,
                patchNotesSent: [
                    ...(i.patchNotesSent ?? h).filter((e) => e.publishedRevision !== n.publishedRevision),
                    n,
                ],
            });
        },
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            (o.delete(t), d.delete(t), c.delete(t), u.delete(t), _.delete(t), E.delete(t), A.delete(t), f.delete(t));
        },
    });
n.d(t, {}, { A: T });
