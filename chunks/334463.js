let r, i, l;
var a = n(855986),
    o = n(73153),
    s = n(652215),
    u = n(806931);
let c = new Map(),
    d = {},
    h = s.CUs.BOTTOM_RIGHT,
    m = { [u.R8.VIDEO]: u.fG[u.R8.VIDEO], [u.R8.CAMERA_PREVIEW]: u.fG[u.R8.CAMERA_PREVIEW] };
class f extends a.Ay.PersistedStore {
    static displayName = "PictureInPictureStore";
    static persistKey = "PictureInPictureStore";
    static migrations = [
        (e) => ({
            pipWidths: {
                [u.R8.VIDEO]: e.pipWidth ?? u.fG[u.R8.VIDEO],
                [u.R8.CAMERA_PREVIEW]: u.fG[u.R8.CAMERA_PREVIEW],
            },
            openPosition: e.openPosition ?? s.CUs.BOTTOM_RIGHT,
        }),
    ];
    initialize(e) {
        if (null == e) {
            ((h = s.CUs.BOTTOM_RIGHT),
                (m = { [u.R8.VIDEO]: u.fG[u.R8.VIDEO], [u.R8.CAMERA_PREVIEW]: u.fG[u.R8.CAMERA_PREVIEW] }));
            return;
        }
        ((h = e.openPosition), (m = e.pipWidths));
    }
    get pipWindow() {
        return null == r && null == i && null == l ? null : c.get(r ?? i ?? l ?? "");
    }
    get pipVideoWindow() {
        return null == r ? null : c.get(r);
    }
    get pipActivityWindow() {
        return null == i ? null : c.get(i);
    }
    get pipFrameWindow() {
        return null == l ? null : c.get(l);
    }
    get pipWindows() {
        return c;
    }
    pipWidth(e) {
        return m[e];
    }
    isEmbeddedActivityHidden() {
        return null == i;
    }
    isFrameHidden() {
        return null == l;
    }
    getDockedRect(e) {
        return d[e];
    }
    isOpen(e) {
        return null != e && c.has(e);
    }
    getState() {
        return { openPosition: h, pipWidths: m };
    }
}
let p = new f(o.h, {
    PICTURE_IN_PICTURE_OPEN: function (e) {
        let { id: t, component: n, props: a } = e;
        if (null != c.get(t)) return;
        let o = { id: t, component: n, position: a.position ?? h, props: a, docked: a.docked ?? !1 };
        switch ((c.set(t, o), n)) {
            case s.o1q.VIDEO:
                null == r && (r = t);
                break;
            case s.o1q.ACTIVITY:
                null == i && (i = t);
                break;
            case s.o1q.FRAME:
                null == l && (l = t);
        }
    },
    PICTURE_IN_PICTURE_CLOSE: function (e) {
        let { id: t } = e;
        if (!c.has(t)) return !1;
        {
            c.delete(t);
            let e = Array.from(c.keys());
            r === t
                ? (r = e.find((e) => {
                      let t = c.get(e);
                      return null != t && t.component === s.o1q.VIDEO;
                  }))
                : i === t
                  ? (i = e.find((e) => {
                        let t = c.get(e);
                        return null != t && t.component === s.o1q.ACTIVITY;
                    }))
                  : l === t &&
                    (l = e.find((e) => {
                        let t = c.get(e);
                        return null != t && t.component === s.o1q.FRAME;
                    }));
        }
    },
    PICTURE_IN_PICTURE_MOVE: function (e) {
        let { id: t, position: n } = e;
        if (null == t || (r !== t && i !== t && l !== t)) return !1;
        {
            let e = new Map();
            (c.forEach((t, r) => {
                e.set(r, { ...t, position: n });
            }),
                (c = e),
                (h = n));
        }
    },
    PICTURE_IN_PICTURE_RESIZE: function (e) {
        let { width: t, pipType: n } = e;
        m[n] = t;
    },
    PICTURE_IN_PICTURE_HIDE: function (e) {
        let { id: t } = e;
        if (r !== t && i !== t && l !== t) return !1;
        {
            let e = c.get(t);
            if (null == e) return !1;
            c.set(t, { ...e, hidden: !0 });
        }
    },
    PICTURE_IN_PICTURE_SHOW: function (e) {
        let { id: t } = e;
        if (r !== t && i !== t && l !== t) return !1;
        {
            let e = c.get(t);
            if (null == e) return !1;
            c.set(t, { ...e, hidden: !1 });
        }
    },
    PICTURE_IN_PICTURE_UPDATE_RECT: function (e) {
        let { id: t, rect: n } = e;
        d[t] = n;
    },
    PICTURE_IN_PICTURE_UPDATE_SELECTED_WINDOW: function (e) {
        let { id: t } = e,
            n = c.get(t);
        if (null != n)
            switch (n.component) {
                case s.o1q.VIDEO:
                    r = t;
                    break;
                case s.o1q.ACTIVITY:
                    i = t;
                    break;
                case s.o1q.FRAME:
                    l = t;
                    break;
                default:
                    n.component;
            }
    },
    LOGOUT: function () {
        ((r = null), (i = null), (l = null), (c = new Map()));
    },
});
n.d(t, {}, { A: p });
