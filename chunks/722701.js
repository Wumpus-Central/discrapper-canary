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
    f = new Map(),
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
        return c.get(e) ?? null;
    }
    getPublishApprovalCopy(e) {
        return u.get(e) ?? null;
    }
    getPublishProgress(e) {
        return _.get(e) ?? null;
    }
    getSafetyRecheck(e) {
        return f.get(e) ?? null;
    }
    getPublishAdds(e) {
        return A.get(e) ?? null;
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
                0 === c.size &&
                0 === _.size &&
                0 === E.size &&
                0 === A.size &&
                0 === f.size &&
                0 === h.size
            )
                return !1;
            (o.clear(), d.clear(), c.clear(), u.clear(), _.clear(), E.clear(), A.clear(), f.clear(), h.clear());
        },
        CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
            let t = !1;
            for (let e of o.keys()) null == s.Ay.getProject(e) && (o.delete(e), (t = !0));
            for (let e of c.keys()) null == s.Ay.getProject(e) && (c.delete(e), (t = !0));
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
                    newAppChannels: u = g,
                    previewDevicePermissions: f = m,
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
                } = e,
                M = !S && c.delete(n),
                U = !S && _.delete(n),
                w = !S && !d.has(n) && A.delete(n),
                G = o.get(n),
                x = (S || (null != G && G.publishedRevision !== h)) && E.delete(n),
                k =
                    null == N ||
                    ((t = G?.patchNotesSent ?? I),
                    t.length === N.length &&
                        t.every(
                            (e, t) => e.publishedRevision === N[t].publishedRevision && e.messageId === N[t].messageId,
                        ))
                        ? (G?.patchNotesSent ?? I)
                        : N;
            if (
                !M &&
                !U &&
                !w &&
                !x &&
                G?.publishState === i &&
                G.surface === a &&
                (0, r.v)(G.previewAppChannels, s) &&
                (0, r.v)(G.newAppChannels ?? g, u) &&
                (0, r.v)(G.previewDevicePermissions ?? m, f) &&
                G.publishedRevision === h &&
                G.publishedAt === p &&
                G.publishing === S &&
                G.patchNotesSent === k &&
                G.newUiUnpublished === C &&
                (G.safetyHold ?? !1) === O &&
                (G.externalApp ?? null) === R &&
                (G.externalAppDisabled ?? !1) === y &&
                (G.externalAppTitle ?? null) === L &&
                (G.externalAppBody ?? null) === b &&
                (0, l.t)(G.views ?? null, D) &&
                (0, r.v)(G.pendingChangesSummary ?? T, v) &&
                (G.pendingChangesSummaryLoading ?? !1) === P
            )
                return !1;
            o.set(n, {
                publishState: i,
                surface: a,
                previewAppChannels: s,
                newAppChannels: u,
                previewDevicePermissions: f,
                publishedRevision: h,
                publishedAt: p,
                publishing: S,
                patchNotesSent: k,
                newUiUnpublished: C,
                safetyHold: O,
                externalApp: R,
                externalAppDisabled: y,
                externalAppTitle: L,
                externalAppBody: b,
                views: D,
                pendingChangesSummary: v,
                pendingChangesSummaryLoading: P,
            });
        },
        CONJURE_PROJECT_PUBLISH_START: function (e) {
            let { projectId: t, adds: n } = e;
            (d.add(t), E.delete(t), null == n ? A.delete(t) : A.set(t, n));
        },
        CONJURE_PROJECT_PUBLISH_SETTLE: function (e) {
            let { projectId: t } = e,
                n = d.delete(t),
                i = o.get(t)?.publishing !== !0,
                r = i && _.delete(t),
                a = i && A.delete(t);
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
                ? (u.delete(t), c.delete(t))
                : c.get(t) !== n && void (c.set(t, n), null == i ? u.delete(t) : u.set(t, i));
        },
        CONJURE_PROJECT_SAFETY_RECHECK: function (e) {
            let { projectId: t, recheck: n } = e;
            if (null == n) return f.delete(t);
            f.set(t, n);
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
            (o.delete(t), d.delete(t), c.delete(t), _.delete(t), E.delete(t), A.delete(t), f.delete(t), h.delete(t));
        },
    });
n.d(t, {}, { A: S });
