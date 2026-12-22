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
    C = {},
    _ = null,
    A = null;
function E(e, t) {
    return Object.fromEntries(
        Object.entries(e).filter((e) => {
            let [n] = e;
            return n !== t;
        }),
    );
}
function f() {
    return ((h = d), (C = {}), (A = null), (_ = null), !0);
}
function g() {
    let e = a.default.getCurrentUser()?.id ?? null,
        t = null != _ && _ !== e;
    return (t && f(), (_ = e), t);
}
function p() {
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
class T extends i.Ay.PersistedStore {
    static displayName = "LabsFeedbackStore";
    static persistKey = "LabsFeedbackStore";
    initialize(e) {
        (this.waitFor(l.Ay, s.A, a.default),
            (C = {}),
            (A = null),
            (_ = a.default.getCurrentUser()?.id ?? null),
            (h = null != e ? { ...d, ...e } : d),
            p());
    }
    getState() {
        return h;
    }
    getOnSince(e) {
        return h.onSince[e] ?? null;
    }
    getLastTypedAt() {
        return A;
    }
}
let m = new T(r.h, {
    LOGOUT: f,
    CONNECTION_OPEN: function () {
        let e = g();
        return p() || e;
    },
    CURRENT_USER_UPDATE: function (e) {
        let { user: t } = e,
            n = g();
        return null == t.labs ? n : p() || n;
    },
    DISCORD_LABS_SET_ENABLED_START: function (e) {
        let { requestId: t, labId: n, enabled: i } = e,
            r = g();
        return (null == _ || (C = { ...C, [n]: { requestId: t, enabled: i } }), r);
    },
    DISCORD_LABS_SET_ENABLED_SUCCESS: function (e) {
        let { requestId: t, labId: n } = e,
            i = g(),
            r = C[n];
        return r?.requestId !== t
            ? i
            : ((C = E(C, n)),
              (h = r.enabled
                  ? { ...h, onSince: { ...h.onSince, [n]: Date.now() } }
                  : { ...h, onSince: E(h.onSince, n) }),
              !0);
    },
    DISCORD_LABS_SET_ENABLED_FAILURE: function (e) {
        let { requestId: t, labId: n } = e,
            i = g();
        return (C[n]?.requestId !== t || (C = E(C, n)), i);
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
        return ((A = Date.now()), !1);
    },
});
n.d(t, {}, { A: m });
