n(321073);
var i = n(855986),
    r = n(73153),
    a = n(419490),
    s = n(31048),
    l = n(311043),
    o = n(1087);
let d = null,
    c = 0,
    u = new Set(),
    _ = [];
function E(e) {
    let { session: t, status: n, startedAt: i, endedAt: r } = e,
        d = l.A.getGame(t.gameId);
    return {
        id: t.id,
        status: n,
        game: { name: d?.name ?? t.gameName, application_id: t.gameId ?? void 0 },
        started_at_ms: i + (0, s.p)(),
        ended_at_ms: null == r ? void 0 : r + (0, s.p)(),
        clip_ids: t.clipIds.filter((e) => {
            let t = a.Ay.getClipById(e);
            return null != t && (0, o.w4)(t);
        }),
    };
}
function A(e, t) {
    if (!(0, o.w4)(e) || null == t || t !== d?.session) return !1;
    (u.add(e.id), f());
}
function f() {
    (c++, _.push(null == d ? null : E(d)));
}
class h extends i.Ay.Store {
    initialize() {
        this.waitFor(a.Ay, l.A);
    }
    getSession() {
        return null == d ? null : E(d);
    }
    getSessionVersion() {
        return c;
    }
    takeSessionUpdates() {
        let e = _;
        return ((_ = []), e);
    }
    getActiveSessionId() {
        return d?.status === "active" ? d.session.id : null;
    }
}
let I = new h(r.h, {
    CLIPS_SESSION_START: function (e) {
        let { session: t } = e,
            n = (0, s.l)();
        (d?.status === "active" && ((d = { ...d, status: "ended", endedAt: n }), f()),
            (u = new Set(E((d = { session: t, status: "active", startedAt: n })).clip_ids)),
            f());
    },
    CLIPS_SESSION_STOP: function () {
        if (null == d || "ended" === d.status) return !1;
        ((d = { ...d, status: "ended", endedAt: (0, s.l)() }), f());
    },
    CLIPS_SAVE_CLIP: function (e) {
        let { clip: t, session: n } = e;
        return !t.isCandidate && A(t, n);
    },
    CLIPS_DELETE_CLIP: function (e) {
        let { id: t } = e;
        if (!u.delete(t)) return !1;
        f();
    },
    CLIPS_PROMOTE_CLIP_CANDIDATE: function (e) {
        let { clip: t, session: n } = e;
        return A(t, n);
    },
    CLIPS_MONTAGE_RENDER_DONE: function (e) {
        let { clip: t, session: n } = e;
        return A(t, n);
    },
    LOGOUT: function () {
        ((d = null), u.clear(), (_ = []), f());
    },
});
n.d(t, {}, { A: I });
