let i, r, a;
n(142703);
var s = n(855986),
    l = n(73153),
    o = n(284016),
    d = n(253932),
    u = n(617617),
    c = n(189081);
let _ = { applicationId: null, originURL: null },
    E = _,
    f = new Set(),
    A = !1;
function h() {
    a = null;
}
function I() {
    ((i = null), (r = null), (f = new Set()), (E.applicationId = null), (E.originURL = null), h());
}
class p extends s.Ay.PersistedStore {
    static displayName = "TestModeStore";
    static persistKey = "TestModeStore";
    initialize(e) {
        ((i = (E = { ...(e ?? _) }).applicationId),
            (r = E.originURL),
            this.waitFor(c.A, o.A, u.A),
            this.syncWith([u.A, o.A], () => !0),
            c.A.whenInitialized(() => {
                A = !0;
            }));
    }
    getTestModeApplicationId() {
        return i;
    }
    inTestModeForApplication(e) {
        return i === e;
    }
    inTestModeForEmbeddedApplication(e) {
        return i === e && null != r;
    }
    shouldDisplayTestMode(e) {
        return d.Q_.getSetting() && this.inTestModeForApplication(e);
    }
    getState() {
        return E;
    }
    get isTestMode() {
        return null != i;
    }
    get isFetchingAuthorization() {
        return f.size > 0;
    }
    get testModeEmbeddedApplicationId() {
        return null != r ? i : null;
    }
    get testModeApplicationId() {
        return i;
    }
    get testModeOriginURL() {
        return r;
    }
    get error() {
        return a;
    }
    whenInitialized(e) {
        this.addConditionalChangeListener(() => {
            if (A) return (setImmediate(e), !1);
        });
    }
}
let m = new p(l.h, {
    DEVELOPER_TEST_MODE_AUTHORIZATION_START: function (e) {
        let { applicationId: t } = e;
        (f.add(t), (a = null));
    },
    DEVELOPER_TEST_MODE_AUTHORIZATION_SUCCESS: function (e) {
        let { applicationId: t, originURL: n } = e;
        ((i = t), (r = n), f.delete(t), (a = null), (E.applicationId = t), (E.originURL = n));
    },
    DEVELOPER_TEST_MODE_AUTHORIZATION_FAIL: function (e) {
        let { applicationId: t, error: n } = e;
        (f.delete(t), (a = n));
    },
    OVERLAY_INITIALIZE: function (e) {
        let { testModeApplicationId: t } = e;
        i = t;
    },
    DEVELOPER_TEST_MODE_RESET_ERROR: h,
    LOGOUT: I,
    DEVELOPER_TEST_MODE_RESET: I,
});
n.d(t, {}, { A: m });
