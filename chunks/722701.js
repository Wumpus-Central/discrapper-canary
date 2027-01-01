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
function p(e, t) {
    return (
        e === t ||
        (null != e &&
            null != t &&
            e.hasBotSurface === t.hasBotSurface &&
            e.commands.length === t.commands.length &&
            e.commands.every(
                (e, n) =>
                    e.type === t.commands[n].type &&
                    e.name === t.commands[n].name &&
                    e.description === t.commands[n].description &&
                    e.dmCapable === t.commands[n].dmCapable,
            ))
    );
}
class m extends i.Ay.Store {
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
let g = [],
    T = [],
    S = [],
    N = new m(a.h, {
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
                    newAppChannels: c = T,
                    previewDevicePermissions: A = g,
                    publishedRevision: h = null,
                    publishedAt: m = null,
                    publishing: N = !1,
                    patchNotesSent: C,
                    newUiUnpublished: O = !1,
                    safetyHold: R = !1,
                    externalApp: y = null,
                    externalAppDisabled: L = !1,
                    externalAppTitle: b = null,
                    externalAppBody: D = null,
                    views: v = null,
                    pendingChangesSummary: P = S,
                    pendingChangesSummaryLoading: M = !1,
                    coverCleared: U = !1,
                    previewBot: w = null,
                } = e,
                G = !N && u.delete(n),
                x = !N && _.delete(n),
                k = !N && !d.has(n) && f.delete(n),
                F = o.get(n),
                B = (N || (null != F && F.publishedRevision !== h)) && E.delete(n),
                V =
                    null == C ||
                    ((t = F?.patchNotesSent ?? I),
                    t.length === C.length &&
                        t.every(
                            (e, t) => e.publishedRevision === C[t].publishedRevision && e.messageId === C[t].messageId,
                        ))
                        ? (F?.patchNotesSent ?? I)
                        : C;
            if (
                !G &&
                !x &&
                !k &&
                !B &&
                F?.publishState === i &&
                F.surface === a &&
                (0, r.v)(F.previewAppChannels, s) &&
                (0, r.v)(F.newAppChannels ?? T, c) &&
                (0, r.v)(F.previewDevicePermissions ?? g, A) &&
                F.publishedRevision === h &&
                F.publishedAt === m &&
                F.publishing === N &&
                F.patchNotesSent === V &&
                F.newUiUnpublished === O &&
                (F.safetyHold ?? !1) === R &&
                (F.externalApp ?? null) === y &&
                (F.externalAppDisabled ?? !1) === L &&
                (F.externalAppTitle ?? null) === b &&
                (F.externalAppBody ?? null) === D &&
                (0, l.t)(F.views ?? null, v) &&
                (0, r.v)(F.pendingChangesSummary ?? S, P) &&
                (F.pendingChangesSummaryLoading ?? !1) === M &&
                (F.coverCleared ?? !1) === U &&
                p(F.previewBot ?? null, w)
            )
                return !1;
            o.set(n, {
                publishState: i,
                surface: a,
                previewAppChannels: s,
                newAppChannels: c,
                previewDevicePermissions: A,
                publishedRevision: h,
                publishedAt: m,
                publishing: N,
                patchNotesSent: V,
                newUiUnpublished: O,
                safetyHold: R,
                externalApp: y,
                externalAppDisabled: L,
                externalAppTitle: b,
                externalAppBody: D,
                views: v,
                pendingChangesSummary: P,
                pendingChangesSummaryLoading: M,
                coverCleared: U,
                previewBot: w,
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
n.d(t, {}, { A: N, E: p });
