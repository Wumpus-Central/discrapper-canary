var i = n(855986),
    r = n(73153),
    l = n(865116),
    s = n(540999),
    a = n(287809),
    o = n(962150),
    c = n(815556),
    u = n(28032);
let d = { onSince: {}, promptedAt: {}, lastActivePromptAt: null },
    h = d,
    _ = {},
    A = null,
    C = null;
function E(e, t) {
    return Object.fromEntries(
        Object.entries(e).filter((e) => {
            let [n] = e;
            return n !== t;
        }),
    );
}
function f() {
    return ((h = d), (_ = {}), (C = null), (A = null), !0);
}
function g() {
    let e = a.default.getCurrentUser()?.id ?? null,
        t = null != A && A !== e;
    return (t && f(), (A = e), t);
}
function T() {
    let e = a.default.getCurrentUser();
    if (e?.labs == null) return !1;
    let t = e.labs,
        n = Object.fromEntries(
            Object.entries(h.onSince).filter((e) => {
                let [n] = e;
                return t[n]?.enabled === !0;
            }),
        );
    return Object.keys(n).length !== Object.keys(h.onSince).length && ((h = { ...h, onSince: n }), !0);
}
class p extends i.Ay.PersistedStore {
    static displayName = "LabsFeedbackStore";
    static persistKey = "LabsFeedbackStore";
    initialize(e) {
        (this.waitFor(l.Ay, s.A, a.default),
            (_ = {}),
            (C = null),
            (A = a.default.getCurrentUser()?.id ?? null),
            (h = null != e ? { ...d, ...e } : d),
            T());
    }
    getState() {
        return h;
    }
    getOnSince(e) {
        return h.onSince[e] ?? null;
    }
    getLastTypedAt() {
        return C;
    }
}
let m = new p(r.h, {
    LOGOUT: f,
    CONNECTION_OPEN: function () {
        let e = g();
        return T() || e;
    },
    CURRENT_USER_UPDATE: function (e) {
        let { user: t } = e,
            n = g();
        return null == t.labs ? n : T() || n;
    },
    DISCORD_LABS_SET_ENABLED_START: function (e) {
        let { requestId: t, labId: n, enabled: i } = e,
            r = g();
        return (null == A || (_ = { ..._, [n]: { requestId: t, enabled: i } }), r);
    },
    DISCORD_LABS_SET_ENABLED_SUCCESS: function (e) {
        let { requestId: t, labId: n } = e,
            i = g(),
            r = _[n];
        return r?.requestId !== t
            ? i
            : ((_ = E(_, n)),
              (h = r.enabled
                  ? { ...h, onSince: { ...h.onSince, [n]: Date.now() } }
                  : { ...h, onSince: E(h.onSince, n) }),
              !0);
    },
    DISCORD_LABS_SET_ENABLED_FAILURE: function (e) {
        let { requestId: t, labId: n } = e,
            i = g();
        return (_[n]?.requestId !== t || (_ = E(_, n)), i);
    },
    DISCORD_LABS_FEEDBACK_PROMPT_SHOWN: function (e) {
        let { labId: t, promptVersion: n, surface: i, shownAt: r } = e;
        return (
            !(0, u.A)() &&
            ((h = {
                ...h,
                promptedAt: { ...h.promptedAt, [(0, o.w5)(t, n, i)]: r },
                lastActivePromptAt: (0, c.Sl)(i) ? r : h.lastActivePromptAt,
            }),
            !0)
        );
    },
    TYPING_START_LOCAL: function () {
        return ((C = Date.now()), !1);
    },
});
n.d(t, {}, { A: m });
