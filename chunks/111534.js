var i = n(397962),
    r = n(855986),
    a = n(73153),
    s = n(91242),
    l = n(165610);
let o = null,
    d = null,
    c = !1,
    u = !1;
function _(e) {
    return (
        null != e &&
        s.A.getAllFrames().some(
            (t) => t.applicationId === e && (0, l.x1)(t) && t.data.orientationLock === i.o.LANDSCAPE,
        )
    );
}
class E extends r.Ay.Store {
    initialize() {
        this.waitFor(s.A);
    }
    getBuilderPreviewApplicationId() {
        return o;
    }
    getPhoneLensApplicationId() {
        return d;
    }
    getLastBuilderPreviewApplicationId() {
        return d;
    }
    isBuilderPreviewMobile() {
        return c;
    }
    isBuilderPreviewLandscape() {
        return u;
    }
}
let f = new E(a.h, {
    LOGOUT: function () {
        if (null == o && null == d && !c && !u) return !1;
        ((o = null), (d = null), (c = !1), (u = !1));
    },
    CONJURE_BUILDER_PREVIEW_APPLICATION_SET: function (e) {
        let { applicationId: t } = e;
        if (o === t) return !1;
        ((o = t), null != t && t !== d && ((d = t), (u = _(t))));
    },
    CONJURE_BUILDER_PREVIEW_MOBILE_SET: function (e) {
        let { enabled: t } = e;
        if (c === t) return !1;
        ((c = t), (u = _(d)));
    },
    CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET: function (e) {
        let { landscape: t } = e;
        if (u === t) return !1;
        u = t;
    },
    FRAME_SET_ORIENTATION_LOCK_STATE: function (e) {
        let { frameId: t, lockState: n } = e;
        if (n !== i.o.LANDSCAPE && n !== i.o.PORTRAIT) return !1;
        let r = s.A.getFrame(t);
        if (null == r || r.applicationId !== d) return !1;
        let a = n === i.o.LANDSCAPE;
        if (u === a) return !1;
        u = a;
    },
});
n.d(t, {}, { A: f });
