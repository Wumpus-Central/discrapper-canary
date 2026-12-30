var i = n(855986),
    r = n(52133),
    a = n(73153),
    s = n(260498),
    l = n(612210);
let o = new Map(),
    d = new Set(),
    u = new Map(),
    c = new Map(),
    _ = new Map(),
    E = new Map(),
    f = new Map(),
    A = new Map(),
    h = new Set(),
    I = [];
class p extends i.Ay.Store {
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
        return u.get(e) ?? null;
    }
    getPublishApprovalCopy(e) {
        return c.get(e) ?? null;
    }
    getPublishProgress(e) {
        return _.get(e) ?? null;
    }
    getSafetyRecheck(e) {
        return A.get(e) ?? null;
    }
    getPublishAdds(e) {
        return f.get(e) ?? null;
    }
    getPublishFailure(e) {
        return E.get(e) ?? null;
    }
    isAppChannelPending(e) {
        return h.has(e);
    }
}
let m = [],
    g = [],
    T = [],
    S = new p(a.h, {
        LOGOUT: function () {
            if (
                0 === o.size &&
                0 === d.size &&
                0 === u.size &&
                0 === _.size &&
                0 === E.size &&
                0 === f.size &&
                0 === A.size &&
                0 === h.size
            )
                return !1;
            (o.clear(), d.clear(), u.clear(), c.clear(), _.clear(), E.clear(), f.clear(), A.clear(), h.clear());
        },
        CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
            let t = !1;
            for (let e of o.keys()) null == s.Ay.getProject(e) && (o.delete(e), (t = !0));
            for (let e of u.keys()) null == s.Ay.getProject(e) && (u.delete(e), (t = !0));
            for (let e of _.keys()) null == s.Ay.getProject(e) && (_.delete(e), (t = !0));
            for (let e of E.keys()) null == s.Ay.getProject(e) && (E.delete(e), (t = !0));
            if (!t) return !1;
        },
        CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
            var t;
            let {
                    projectId: n,
                    publishState: i,
                    surface: a,
                    previewAppChannels: s,
                    newAppChannels: c = g,
                    previewDevicePermissions: A = m,
                    publishedRevision: h = null,
                    publishedAt: p = null,
                    publishing: S = !1,
                    patchNotesSent: N,
                    newUiUnpublished: C = !1,
                    safetyHold: O = !1,
                    externalApp: R = null,
                    externalAppDisabled: y = !1,
                    externalAppTitle: L = null,
                    externalAppBody: b = null,
                    views: D = null,
                    pendingChangesSummary: v = T,
                    pendingChangesSummaryLoading: P = !1,
                    coverCleared: M = !1,
                } = e,
                U = !S && u.delete(n),
                w = !S && _.delete(n),
                G = !S && !d.has(n) && f.delete(n),
                x = o.get(n),
                k = (S || (null != x && x.publishedRevision !== h)) && E.delete(n),
                F =
                    null == N ||
                    ((t = x?.patchNotesSent ?? I),
                    t.length === N.length &&
                        t.every(
                            (e, t) => e.publishedRevision === N[t].publishedRevision && e.messageId === N[t].messageId,
                        ))
                        ? (x?.patchNotesSent ?? I)
                        : N;
            if (
                !U &&
                !w &&
                !G &&
                !k &&
                x?.publishState === i &&
                x.surface === a &&
                (0, r.v)(x.previewAppChannels, s) &&
                (0, r.v)(x.newAppChannels ?? g, c) &&
                (0, r.v)(x.previewDevicePermissions ?? m, A) &&
                x.publishedRevision === h &&
                x.publishedAt === p &&
                x.publishing === S &&
                x.patchNotesSent === F &&
                x.newUiUnpublished === C &&
                (x.safetyHold ?? !1) === O &&
                (x.externalApp ?? null) === R &&
                (x.externalAppDisabled ?? !1) === y &&
                (x.externalAppTitle ?? null) === L &&
                (x.externalAppBody ?? null) === b &&
                (0, l.t)(x.views ?? null, D) &&
                (0, r.v)(x.pendingChangesSummary ?? T, v) &&
                (x.pendingChangesSummaryLoading ?? !1) === P &&
                (x.coverCleared ?? !1) === M
            )
                return !1;
            o.set(n, {
                publishState: i,
                surface: a,
                previewAppChannels: s,
                newAppChannels: c,
                previewDevicePermissions: A,
                publishedRevision: h,
                publishedAt: p,
                publishing: S,
                patchNotesSent: F,
                newUiUnpublished: C,
                safetyHold: O,
                externalApp: R,
                externalAppDisabled: y,
                externalAppTitle: L,
                externalAppBody: b,
                views: D,
                pendingChangesSummary: v,
                pendingChangesSummaryLoading: P,
                coverCleared: M,
            });
        },
        CONJURE_PROJECT_PUBLISH_START: function (e) {
            let { projectId: t, adds: n } = e;
            (d.add(t), E.delete(t), null == n ? f.delete(t) : f.set(t, n));
        },
        CONJURE_PROJECT_PUBLISH_SETTLE: function (e) {
            let { projectId: t } = e,
                n = d.delete(t),
                i = o.get(t)?.publishing !== !0,
                r = i && _.delete(t),
                a = i && f.delete(t);
            return n || r || a;
        },
        CONJURE_PROJECT_PUBLISH_FAILED: function (e) {
            let { projectId: t, message: n } = e;
            if (E.get(t) === n) return !1;
            E.set(t, n);
        },
        CONJURE_PROJECT_PUBLISH_APPROVAL: function (e) {
            let { projectId: t, approvalUrl: n, approvalCopy: i } = e;
            return null == n
                ? (c.delete(t), u.delete(t))
                : u.get(t) !== n && void (u.set(t, n), null == i ? c.delete(t) : c.set(t, i));
        },
        CONJURE_PROJECT_SAFETY_RECHECK: function (e) {
            let { projectId: t, recheck: n } = e;
            if (null == n) return A.delete(t);
            A.set(t, n);
        },
        CONJURE_PROJECT_PUBLISH_PROGRESS: function (e) {
            let { projectId: t, progress: n } = e;
            if (_.get(t)?.stage === n.stage) return !1;
            _.set(t, n);
        },
        CONJURE_PROJECT_APP_CHANNEL_PENDING: function (e) {
            let { projectId: t, pending: n } = e;
            if (h.has(t) === n) return !1;
            n ? h.add(t) : h.delete(t);
        },
        CONJURE_PROJECT_PATCH_NOTES_SENT: function (e) {
            let { projectId: t, sent: n } = e,
                i = o.get(t);
            if (null == i) return !1;
            o.set(t, {
                ...i,
                patchNotesSent: [
                    ...(i.patchNotesSent ?? I).filter((e) => e.publishedRevision !== n.publishedRevision),
                    n,
                ],
            });
        },
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            (o.delete(t), d.delete(t), u.delete(t), _.delete(t), E.delete(t), f.delete(t), A.delete(t), h.delete(t));
        },
    });
n.d(t, {}, { A: S });
