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
    A = new Set(),
    f = [];
class h extends i.Ay.Store {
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
        return E.get(e) ?? null;
    }
    getPublishFailure(e) {
        return _.get(e) ?? null;
    }
    isAppChannelPending(e) {
        return A.has(e);
    }
}
let I = [],
    p = [],
    m = [],
    g = new h(a.h, {
        LOGOUT: function () {
            if (
                0 === o.size &&
                0 === d.size &&
                0 === c.size &&
                0 === u.size &&
                0 === _.size &&
                0 === E.size &&
                0 === A.size
            )
                return !1;
            (o.clear(), d.clear(), c.clear(), u.clear(), _.clear(), E.clear(), A.clear());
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
                    newAppChannels: d = p,
                    previewDevicePermissions: E = I,
                    publishedRevision: A = null,
                    publishedAt: h = null,
                    publishing: g = !1,
                    patchNotesSent: T,
                    newUiUnpublished: S = !1,
                    safetyHold: N = !1,
                    views: C = null,
                    pendingChangesSummary: O = m,
                    pendingChangesSummaryLoading: R = !1,
                } = e,
                y = !g && c.delete(n),
                L = !g && u.delete(n),
                b = o.get(n),
                D = (g || (null != b && b.publishedRevision !== A)) && _.delete(n),
                v =
                    null == T ||
                    ((t = b?.patchNotesSent ?? f),
                    t.length === T.length &&
                        t.every(
                            (e, t) => e.publishedRevision === T[t].publishedRevision && e.messageId === T[t].messageId,
                        ))
                        ? (b?.patchNotesSent ?? f)
                        : T;
            if (
                !y &&
                !L &&
                !D &&
                b?.publishState === i &&
                b.surface === a &&
                (0, r.v)(b.previewAppChannels, s) &&
                (0, r.v)(b.newAppChannels ?? p, d) &&
                (0, r.v)(b.previewDevicePermissions ?? I, E) &&
                b.publishedRevision === A &&
                b.publishedAt === h &&
                b.publishing === g &&
                b.patchNotesSent === v &&
                b.newUiUnpublished === S &&
                (b.safetyHold ?? !1) === N &&
                (0, l.t)(b.views ?? null, C) &&
                (0, r.v)(b.pendingChangesSummary ?? m, O) &&
                (b.pendingChangesSummaryLoading ?? !1) === R
            )
                return !1;
            o.set(n, {
                publishState: i,
                surface: a,
                previewAppChannels: s,
                newAppChannels: d,
                previewDevicePermissions: E,
                publishedRevision: A,
                publishedAt: h,
                publishing: g,
                patchNotesSent: v,
                newUiUnpublished: S,
                safetyHold: N,
                views: C,
                pendingChangesSummary: O,
                pendingChangesSummaryLoading: R,
            });
        },
        CONJURE_PROJECT_PUBLISH_START: function (e) {
            let { projectId: t } = e;
            (d.add(t), _.delete(t));
        },
        CONJURE_PROJECT_PUBLISH_SETTLE: function (e) {
            let { projectId: t } = e,
                n = d.delete(t),
                i = o.get(t)?.publishing !== !0 && u.delete(t);
            return n || i;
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
            if (null == n) return E.delete(t);
            E.set(t, n);
        },
        CONJURE_PROJECT_PUBLISH_PROGRESS: function (e) {
            let { projectId: t, progress: n } = e;
            if (u.get(t)?.stage === n.stage) return !1;
            u.set(t, n);
        },
        CONJURE_PROJECT_APP_CHANNEL_PENDING: function (e) {
            let { projectId: t, pending: n } = e;
            if (A.has(t) === n) return !1;
            n ? A.add(t) : A.delete(t);
        },
        CONJURE_PROJECT_PATCH_NOTES_SENT: function (e) {
            let { projectId: t, sent: n } = e,
                i = o.get(t);
            if (null == i) return !1;
            o.set(t, {
                ...i,
                patchNotesSent: [
                    ...(i.patchNotesSent ?? f).filter((e) => e.publishedRevision !== n.publishedRevision),
                    n,
                ],
            });
        },
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            (o.delete(t), d.delete(t), c.delete(t), u.delete(t), _.delete(t), E.delete(t), A.delete(t));
        },
    });
n.d(t, {}, { A: g });
