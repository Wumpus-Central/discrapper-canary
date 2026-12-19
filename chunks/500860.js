var i = n(855986),
    r = n(73153),
    l = n(287809),
    s = n(962150),
    a = n(815556);
let o = { onSince: {}, promptedAt: {}, lastActivePromptAt: null },
    c = o,
    u = {},
    d = null,
    h = null;
function C(e, t) {
    return Object.fromEntries(
        Object.entries(e).filter((e) => {
            let [n] = e;
            return n !== t;
        }),
    );
}
function _() {
    return ((c = o), (u = {}), (h = null), (d = null), !0);
}
function A() {
    let e = l.default.getCurrentUser()?.id ?? null,
        t = null != d && d !== e;
    return (t && _(), (d = e), t);
}
function E() {
    let e = l.default.getCurrentUser();
    if (e?.labs == null) return !1;
    let t = e.labs,
        n = Object.fromEntries(
            Object.entries(c.onSince).filter((e) => {
                let [n] = e;
                return t[n]?.enabled === !0;
            }),
        );
    return Object.keys(n).length !== Object.keys(c.onSince).length && ((c = { ...c, onSince: n }), !0);
}
class f extends i.Ay.PersistedStore {
    static displayName = "LabsFeedbackStore";
    static persistKey = "LabsFeedbackStore";
    initialize(e) {
        (this.waitFor(l.default),
            (u = {}),
            (h = null),
            (d = l.default.getCurrentUser()?.id ?? null),
            (c = null != e ? { ...o, ...e } : o),
            E());
    }
    getState() {
        return c;
    }
    getOnSince(e) {
        return c.onSince[e] ?? null;
    }
    getLastTypedAt() {
        return h;
    }
}
let g = new f(r.h, {
    LOGOUT: _,
    CONNECTION_OPEN: function () {
        let e = A();
        return E() || e;
    },
    CURRENT_USER_UPDATE: function (e) {
        let { user: t } = e,
            n = A();
        return null == t.labs ? n : E() || n;
    },
    DISCORD_LABS_SET_ENABLED_START: function (e) {
        let { requestId: t, labId: n, enabled: i } = e,
            r = A();
        return (null == d || (u = { ...u, [n]: { requestId: t, enabled: i } }), r);
    },
    DISCORD_LABS_SET_ENABLED_SUCCESS: function (e) {
        let { requestId: t, labId: n } = e,
            i = A(),
            r = u[n];
        return r?.requestId !== t
            ? i
            : ((u = C(u, n)),
              (c = r.enabled
                  ? { ...c, onSince: { ...c.onSince, [n]: Date.now() } }
                  : { ...c, onSince: C(c.onSince, n) }),
              !0);
    },
    DISCORD_LABS_SET_ENABLED_FAILURE: function (e) {
        let { requestId: t, labId: n } = e,
            i = A();
        return (u[n]?.requestId !== t || (u = C(u, n)), i);
    },
    DISCORD_LABS_FEEDBACK_PROMPT_SHOWN: function (e) {
        let { labId: t, promptVersion: n, surface: i, shownAt: r } = e;
        return (
            (c = {
                ...c,
                promptedAt: { ...c.promptedAt, [(0, s.w5)(t, n, i)]: r },
                lastActivePromptAt: (0, a.Sl)(i) ? r : c.lastActivePromptAt,
            }),
            !0
        );
    },
    TYPING_START_LOCAL: function () {
        return ((h = Date.now()), !1);
    },
    DISCORD_LABS_FEEDBACK_DEV_OVERRIDE: function (e) {
        let { onSince: t, forgetPrompts: n } = e;
        return !1;
    },
});
n.d(t, {}, { A: g });
