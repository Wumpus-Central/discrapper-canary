let i, r;
(n.d(t, { A: () => N }), n(321073));
var a = n(435558),
    s = n.n(a),
    l = n(115560),
    o = n(855986),
    d = n(506774),
    c = n(73153),
    u = n(315069);
class _ extends u.A {
    id;
    widgets;
    version;
    constructor(e) {
        (super(), (this.version = Number(e.version) ?? 0), (this.id = e.id || ""), (this.widgets = e.widgets || []));
    }
}
class E extends u.A {
    id;
    layoutId;
    type;
    anchor;
    size;
    minSize;
    pinned;
    hidden;
    interactiveWhenLocked;
    showExtrasHintTimestamp;
    zIndex;
    opacity;
    meta;
    constructor(e) {
        (super(), (this.id = e.id || ""), (this.layoutId = e.layoutId || ""), (this.type = e.type));
        let t = e.anchor ?? {},
            n = e.size ?? {},
            i = "number" == typeof t.top ? t.top : void 0,
            r = "number" == typeof t.bottom ? t.bottom : void 0,
            a = "number" == typeof t.left ? t.left : void 0,
            s = "number" == typeof t.right ? t.right : void 0;
        ((null != i && null != r && "auto" === n.height) || (null != r ? (i = void 0) : (r = void 0)),
            (null != a && null != s && "auto" === n.width) || (null != s ? (a = void 0) : (s = void 0)),
            null == i && null == r && (i = 0),
            null == a && null == s && (a = 0),
            (this.anchor = { top: i, left: a, bottom: r, right: s }),
            (this.size = { width: 0, height: 0, ...e.size }),
            (this.minSize = { width: void 0, height: void 0, ...e.minSize }),
            (this.pinned = !!e.pinned),
            (this.hidden = !!e.hidden),
            (this.interactiveWhenLocked = !!e.interactiveWhenLocked),
            (this.zIndex = e.zIndex || 0),
            (this.opacity = e.opacity ?? 1),
            (this.meta = { ...e.meta }),
            null != e.showExtrasHintTimestamp && (this.showExtrasHintTimestamp = e.showExtrasHintTimestamp));
    }
}
var A = n(5463),
    f = n(881957),
    h = n(652215),
    I = n(644434);
let p = "migrated",
    m = {
        [h.uss.GUILDS]: {
            resizeX: !1,
            resizeY: !0,
            dragAnywhere: !1,
            layoutPolicy: f.X.OPTIONAL,
            defaultSettings: {
                anchor: { left: 0.175, top: 0.05, bottom: void 0, right: void 0 },
                size: { width: "auto", height: 0.65 },
                pinned: !1,
                minSize: { width: 312, height: 300 },
            },
            version: 0,
        },
        [h.uss.TEXT]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !1,
            layoutPolicy: f.X.OPTIONAL,
            defaultSettings: {
                anchor: { left: 0.26, top: 0.05, bottom: void 0, right: void 0 },
                size: { width: 0.565, height: 0.65 },
                pinned: !0,
                minSize: { width: 430, height: 300 },
            },
            version: 0,
        },
        [h.uss.VOICE]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: 0.011, top: 0.011, bottom: void 0, right: void 0 },
                size: { width: "auto", height: "auto" },
                pinned: !0,
                minSize: { width: 272, height: 100 },
            },
            version: 0,
        },
        [h.uss.GUILDS_TEXT]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !1,
            layoutPolicy: f.X.OPTIONAL_DEFAULT,
            defaultSettings: {
                anchor: { left: void 0, top: 0.05, bottom: void 0, right: 0.25 },
                size: { width: 0.6, height: 0.45 },
                pinned: !1,
                minSize: { height: 300, width: 610 },
            },
            version: 0,
        },
        [h.uss.VOICE_V3]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: 0.01, top: 0.35, bottom: void 0, right: void 0 },
                size: { width: "auto", height: "auto" },
                pinned: !0,
                minSize: { width: 272, height: 24 },
            },
            version: 4,
        },
        [h.uss.VIDEO]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !0,
            layoutPolicy: f.X.OPTIONAL_DEFAULT,
            defaultSettings: {
                anchor: { left: 0.01, top: void 0, bottom: 0.02, right: void 0 },
                size: { fixed: !0, width: 408, height: 128 },
                pinned: !0,
                minSize: { width: 128, height: 128 },
            },
            version: 4,
        },
        [h.uss.GO_LIVE]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !0,
            layoutPolicy: f.X.OPTIONAL_DEFAULT,
            defaultSettings: {
                anchor: { left: void 0, top: void 0, bottom: 0.02, right: 0.01 },
                size: { fixed: !0, width: 256, height: 144 },
                pinned: !1,
                minSize: { width: 276, height: 164 },
            },
            version: 4,
        },
        [h.uss.QUICK_ACTIONS]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: 0.34, top: 0.02, bottom: void 0, right: void 0 },
                size: { width: "auto", height: "auto" },
                pinned: !1,
                minSize: { width: 216, height: 56 },
            },
            version: 4,
        },
        [h.uss.NOTIFICATIONS]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: 0.01, top: 0.02, bottom: void 0, right: void 0 },
                size: { height: "auto", width: "auto" },
                pinned: !0,
                minSize: { width: 320, height: 100 },
            },
            version: 4,
        },
        [h.uss.ACTIVITY]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: void 0, top: 0.35, bottom: void 0, right: 0.01 },
                size: { height: "auto", width: "auto" },
                pinned: !1,
                minSize: { width: 320, height: 100 },
            },
            version: 4,
        },
        [h.uss.TEXT_CHAT_V3]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !1,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: void 0, top: 0.14, bottom: void 0, right: 0.26 },
                size: { fixed: !0, height: 372, width: 500 },
                minSize: { width: 350, height: 100 },
                pinned: !1,
            },
            version: 4,
        },
        [h.uss.FRIENDS]: {
            resizeX: !1,
            resizeY: !0,
            dragAnywhere: !0,
            constrainAutoSizeToExplicitResizeEvents: !0,
            layoutPolicy: f.X.REQUIRED,
            defaultSettings: {
                anchor: { left: void 0, top: 0.14, bottom: 0.3, right: 0.01 },
                size: { fixed: !0, height: "auto", width: 350 },
                minSize: { width: 350, height: 350 },
                pinned: !1,
            },
            version: 4,
        },
        [h.uss.CLICK_ZONE_DEBUG]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !0,
            layoutPolicy: f.X.DEBUG,
            defaultSettings: {
                anchor: { left: void 0, top: 0.35, bottom: void 0, right: 0.35 },
                size: { height: "auto", width: "auto" },
                pinned: !0,
                minSize: { width: 50, height: 50 },
            },
            version: 4,
        },
        [h.uss.PERFORMANCE_DEBUG]: {
            resizeX: !1,
            resizeY: !1,
            dragAnywhere: !0,
            layoutPolicy: f.X.DEBUG,
            defaultSettings: {
                anchor: { left: void 0, top: 0.1, bottom: void 0, right: 0.1 },
                size: { height: "auto", width: "auto" },
                pinned: !0,
                minSize: { width: 120, height: 300 },
            },
            version: 4,
        },
        [h.uss.CONJURE]: {
            resizeX: !0,
            resizeY: !0,
            dragAnywhere: !1,
            layoutPolicy: f.X.OPTIONAL,
            defaultSettings: {
                anchor: { left: 0.35, top: 0.2, bottom: void 0, right: void 0 },
                size: { fixed: !0, width: 400 + I.GY.width, height: 300 + I.GY.height },
                pinned: !1,
                minSize: { width: 160 + I.GY.width, height: 120 + I.GY.height },
            },
            version: 4,
        },
    };
function g(e, t) {
    let n = r[e];
    if (null == n) return !1;
    let a = i[n.layoutId];
    return null != a && t(n, a);
}
function T(e) {
    let t = m[e];
    if (null != t) return t.defaultSettings;
}
class S extends o.Ay.PersistedStore {
    static displayName = "LayoutStore";
    static persistKey = "LayoutStore";
    static migrations = [
        () => {
            let { pinnedWidgets: e, positions: t, sizes: n, v: i } = { ...d.w.get("OverlayStore") };
            if (5 === i && e) {
                let i = [],
                    r = e.map((e) => {
                        let r = null != t ? t[e] : null,
                            a = null != n ? n[e] : null,
                            s = {
                                id: e,
                                layoutId: p,
                                type: e,
                                anchor: r || { top: -1, left: -1, bottom: null, right: null },
                                size: a || { width: -1, height: -1 },
                                pinned: !0,
                                zIndex: 0,
                            };
                        return (i.push([s.id, s]), s.id);
                    });
                return { layouts: [[p, { id: p, widgets: r }]], widgets: i };
            }
            return { layouts: [], widgets: [] };
        },
        (e) => {
            let { layouts: t, widgets: n } = e,
                i = new Set(Object.keys(h.uss)),
                r = Array.from(n).filter((e) => {
                    let [t] = e;
                    return !i.has(t);
                }),
                a = Array.from(t).filter((e) => {
                    let [t] = e;
                    return t !== p;
                });
            return (
                a.forEach((e) => {
                    let [t, n] = e,
                        i = null,
                        a = null;
                    if (
                        (n.widgets.find((e) => {
                            let n = r.find((n) => {
                                let [i, r] = n;
                                return i === e && r.layoutId === t;
                            });
                            return (
                                null != n &&
                                (null == a && n[1].type === h.uss.VOICE && (a = n[0]),
                                null == i && n[1].type === h.uss.TEXT && (i = n[1].pinned),
                                (null != i && null != a) || void 0)
                            );
                        }),
                        i || null == a)
                    )
                        return;
                    let s = (0, l.A)();
                    n.widgets = [a, s];
                    let o = T(h.uss.GUILDS_TEXT);
                    null != o && r.push([s, { ...o, type: h.uss.GUILDS_TEXT, id: s, layoutId: t, zIndex: 2 }]);
                }),
                { widgets: r, layouts: a }
            );
        },
        (e) => {
            let { layouts: t, widgets: n } = e;
            return {
                layouts: t.reduce((e, t) => {
                    let [n, i] = t;
                    return ((e[n] = i), e);
                }, {}),
                widgets: n.reduce((e, t) => {
                    let [n, i] = t;
                    return ((e[n] = i), e);
                }, {}),
            };
        },
        (e) => {
            let { layouts: t, widgets: n } = e,
                i = {};
            for (let e in t) {
                let n = t[e];
                i[e] = { ...n, version: 0 };
            }
            return { layouts: i, widgets: n };
        },
    ];
    initialize(e) {
        if (null != e && null != e.layouts && null != e.widgets) {
            var t, n;
            let a, l;
            ((t = e.layouts),
                (a = {}),
                s().forEach(t, (e, t) => {
                    a[t] = new _(e);
                }),
                (i = a),
                (n = e.widgets),
                (l = {}),
                s().forEach(n, (e, t) => {
                    l[t] = new E(e);
                }),
                (r = l));
        } else ((i = {}), (r = {}));
        let a = !1,
            o = [];
        (s().forEach(m, (e, t) => {
            e.layoutPolicy === f.X.REQUIRED && o.push(t);
        }),
            s().forEach(i, (e, t) => {
                let n = this.getWidgetsForLayout(t),
                    s = !1;
                for (let i of o) {
                    let o = n.find((e) => e.type === i);
                    if (null != o || m[i].version !== e.version) continue;
                    s = a = !0;
                    let d = (0, l.A)(),
                        c = T(i);
                    if (null == c) return;
                    ((o = new E({ ...c, type: i, id: d, layoutId: t, zIndex: n.length })),
                        n.push(o),
                        (r = { ...r, [d]: o }));
                }
                s &&
                    ((e = e.set(
                        "widgets",
                        n.map((e) => {
                            let { id: t } = e;
                            return t;
                        }),
                    )),
                    (i = { ...i, [t]: e }));
            }),
            s().forEach(r, (e, t) => {
                let n = i[e.layoutId];
                (null == n || 0 > n.widgets.indexOf(t)) && ((r = { ...r }), delete r[t], (a = !0));
            }),
            a && (this.persist(), this.emitChange()));
    }
    getState() {
        return { layouts: i, widgets: r };
    }
    getLayouts() {
        return i;
    }
    getLayout(e) {
        return i[e];
    }
    getAllWidgets() {
        return r;
    }
    getWidget(e) {
        return r[e];
    }
    getWidgetsForLayout(e) {
        let t = this.getLayout(e);
        return null == t
            ? []
            : t.widgets.reduce((e, t) => {
                  let n = this.getWidget(t);
                  return (null != n && e.push(n), e);
              }, []);
    }
    getAllUnpinnedPinnedWidgets(e) {
        let t = this.getWidgetsForLayout(e),
            n = [];
        return (
            t.forEach((e) => {
                let t = this.getWidgetConfig(e.type);
                if (null == t) {
                    e.pinned || n.push(e.type);
                    return;
                }
                t.layoutPolicy === f.X.REQUIRED || e.pinned || n.push(e.type);
            }),
            n
        );
    }
    getWidgetConfig(e) {
        return m[e];
    }
    getWidgetDefaultSettings(e) {
        return T(e);
    }
    getWidgetType(e) {
        let t = r[e];
        return null != t ? t.type : "";
    }
    getWidgetsByType(e) {
        return Object.values(r).filter((t) => t.type === e);
    }
    getWidgetsByTypeAndLayout(e, t) {
        return Object.values(r).filter((n) => n.type === e && n.layoutId === t);
    }
    getRegisteredWidgets() {
        return m;
    }
    getDefaultLayout(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            n = [];
        return (
            s().forEach(this.getRegisteredWidgets(), (i, r) => {
                switch (i.layoutPolicy) {
                    case f.X.REQUIRED:
                    case f.X.OPTIONAL_DEFAULT:
                        if ((i.version ?? 0) === t) {
                            let t = T(r);
                            if (null == t) return;
                            n.push({ ...t, type: r, id: (0, l.A)(), layoutId: e });
                        }
                }
            }),
            n
        );
    }
}
let N = new S(c.h, {
    LAYOUT_CREATE: function (e) {
        let { layoutId: t, widgets: n, version: a, defaultResolution: s } = e;
        if (null != i[t] && i[t].version === a) return !1;
        let o = [];
        (n.forEach((e, t) => {
            let n = (function (e) {
                    let t = i[p];
                    if (null != t)
                        for (let n of t.widgets) {
                            let t = r[n];
                            if (null != t && t.type === e) return t;
                        }
                    return null;
                })(e.type),
                a = { ...e, zIndex: t };
            ("" === a.id && (a.id = (0, l.A)()),
                null != n &&
                    ((a.pinned = n.pinned),
                    -1 !== n.anchor.left && (a.anchor = (0, A.NO)(n.anchor, s)),
                    -1 !== n.size.width && (a.size = (0, A.R9)(n.size, s))),
                (r = { ...r, [a.id]: new E(a) }),
                o.push(a.id));
        }),
            (i = { ...i, [t]: new _({ id: t, widgets: o, version: a }) }));
    },
    LAYOUT_SET_PINNED: function (e) {
        let { widgetId: t, pinned: n } = e;
        return g(t, (e, t) => {
            var i, a;
            ((i = e), (a = n), (r = { ...r, [i.id]: i.set("pinned", a ?? !i.pinned) }));
        });
    },
    LAYOUT_SET_WIDGETS_HIDDEN: function (e) {
        let { widgetIds: t, hidden: n } = e,
            i = !1;
        for (let e of t) {
            let t = r[e];
            null != t && t.hidden !== n && ((r = { ...r, [e]: t.set("hidden", n) }), (i = !0));
        }
        return i;
    },
    LAYOUT_SET_WIDGET_INTERACTIVE_WHEN_LOCKED: function (e) {
        let { widgetId: t, interactiveWhenLocked: n } = e,
            i = r[t];
        return (
            null != i && i.interactiveWhenLocked !== n && ((r = { ...r, [t]: i.set("interactiveWhenLocked", n) }), !0)
        );
    },
    LAYOUT_UPDATE_WIDGET: function (e) {
        let { widgetId: t, anchor: n, size: i, opacity: a, minSize: s, defaultSize: l } = e;
        return g(t, (e, t) =>
            (function (e) {
                let { widget: t, anchor: n, size: i, opacity: a, minSize: s, defaultSize: l } = e;
                if (
                    ((r = {
                        ...r,
                        [t.id]: t.merge({
                            anchor: n ?? t.anchor,
                            size: i ?? t.size,
                            opacity: a ?? t.opacity,
                            minSize: s ?? t.minSize,
                        }),
                    }),
                    null != l)
                ) {
                    let e = m[t.type];
                    null != e && (e.defaultSettings.size = { fixed: e.defaultSettings.size.fixed, ...l });
                }
            })({ widget: e, anchor: n, size: i, opacity: a, minSize: s, defaultSize: l }),
        );
    },
    LAYOUT_SET_TOP_WIDGET: function (e) {
        let { widgetId: t } = e;
        return g(t, (e, t) =>
            (function (e, t) {
                let n,
                    i =
                        ((n = []),
                        e.widgets.forEach((e) => {
                            let t = r[e];
                            null != t && n.push(t);
                        }),
                        n);
                i.sort((e, t) => e.zIndex - t.zIndex);
                let a = i.findIndex((e) => e.id === t);
                if (a === i.length - 1) return !1;
                i.push(i.splice(a, 1)[0]);
                for (let e = 0; e < i.length; e++) {
                    var s, l;
                    ((s = i[e]), (l = e), (r = { ...r, [s.id]: s.set("zIndex", l) }));
                }
                return !0;
            })(t, e.id),
        );
    },
    LAYOUT_DELETE_WIDGET: function (e) {
        let { widgetId: t } = e;
        ((r = { ...r }),
            delete r[t],
            s().forEach(i, (e, n) => {
                if (n === p) return;
                let r = e.widgets.indexOf(t);
                if (r >= 0) {
                    let t = [...e.widgets];
                    (t.splice(r, 1), (i = { ...i, [n]: e.set("widgets", t) }));
                }
            }));
    },
    LAYOUT_DELETE_ALL_WIDGETS: function (e) {
        let { layoutId: t } = e,
            n = i[t];
        if (null == n) return !1;
        (n.widgets.forEach((e) => {
            ((r = { ...r }), delete r[e]);
        }),
            (i = { ...i, [n.id]: n.set("widgets", []) }));
    },
    LAYOUT_CREATE_WIDGETS: function (e) {
        let { widgetConfigs: t } = e,
            n = !1;
        return (
            t.forEach((e) => {
                let t = new E(e),
                    a = i[t.layoutId];
                if (null == a) return;
                ((n = !0), (t = t.set("zIndex", a.widgets.length)), (r = { ...r, [t.id]: t }));
                let s = [...a.widgets, t.id];
                i = { ...i, [a.id]: a.set("widgets", s) };
            }),
            n
        );
    },
    LAYOUT_SET_WIDGET_META: function (e) {
        let { widgetId: t, meta: n } = e;
        return g(t, (e, t) => {
            var i, a;
            ((i = e), (a = n), (r = { ...r, [i.id]: i.merge({ meta: { ...(i.meta ?? {}), ...a } }) }));
        });
    },
    LAYOUT_SHOW_OVERLAY_EXTRAS_HINT: function (e) {
        let { widgetId: t } = e;
        return g(t, (e, t) => {
            r = { ...r, [e.id]: e.merge({ showExtrasHintTimestamp: Date.now() }) };
        });
    },
    LAYOUT_SET_DEFAULT_CONFIG: function (e) {
        let { widgetType: t, defaultConfig: n } = e;
        m[t] = { ...m[t], ...n };
    },
});
