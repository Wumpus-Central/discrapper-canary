i.d(e, { A: () => g });
var n = i(607399),
    s = i(855986),
    o = i(73153),
    r = i(448388);
let l = Object.freeze({
    "voice-conversations": { popoutOffset: { x: 45, y: 0 } },
    "writing-messages": { prerequisites: ["voice-conversations"], popoutOffset: { x: -36, y: 0 } },
    "direct-messages": { popoutOffset: { x: 50, y: 0 } },
    "create-first-server": { popoutOffset: { x: 45, y: 0 } },
    "organize-by-topic": { popoutOffset: { x: 50, y: 0 } },
    "instant-invite": { prerequisites: ["organize-by-topic"], popoutOffset: { x: -10, y: 0 } },
    "whos-online": { prerequisites: ["instant-invite"], popoutOffset: { x: -50, y: 0 } },
    "server-settings": { prerequisites: ["instant-invite"], popoutOffset: { y: 32, x: 0 } },
    "friends-list": { prerequisites: ["instant-invite"], popoutOffset: { x: 45, y: 0 } },
    "create-more-servers": { prerequisites: ["server-settings"], popoutOffset: { x: 45, y: 0 } },
});
i(436317);
let a = {},
    c = {},
    u = !0,
    p = {},
    d = !1;
function f() {
    if (((p = {}), !u))
        for (let [t, e] of Object.entries(l)) {
            let i = !1 !== a[t];
            if (((p[t] = i), i && null != e.prerequisites)) for (let i of e.prerequisites) !1 !== a[i] && (p[t] = !1);
        }
}
class h extends s.Ay.Store {
    static displayName = "TutorialIndicatorStore";
    initialize() {
        (f(), this.mustEmitChanges((t) => "CONNECTION_OPEN" !== t.type), this.waitFor(r.A));
    }
    shouldShow(t) {
        return !(!d || u || (n.Fr && ["writing-messages", "organize-by-topic"].includes(t))) && (p[t] || !1);
    }
    shouldShowAnyIndicators() {
        return !u;
    }
    getIndicators() {
        return c;
    }
    getData() {
        return l;
    }
    getDefinition(t) {
        let e = this.getData();
        return null != e ? e[t] : null;
    }
}
let g = new h(o.h, {
    CONNECTION_OPEN: function (t) {
        let { tutorial: e } = t;
        ((d = !0),
            (u = !0),
            (a = {}),
            null != e && ((u = e.indicators_suppressed), e.indicators_confirmed.forEach((t) => (a[t] = !1))),
            f());
    },
    CONNECTION_CLOSED: function () {
        d = !1;
    },
    TUTORIAL_INDICATOR_DISMISS: function (t) {
        ((a = { ...a, [t.tutorialId]: !1 }), (c = { ...c }), delete c[t.tutorialId], f());
    },
    TUTORIAL_INDICATOR_SHOW: function (t) {
        c = { ...c, [t.tutorialId]: t.renderData };
    },
    TUTORIAL_INDICATOR_HIDE: function (t) {
        ((c = { ...c }), delete c[t.tutorialId]);
    },
    TUTORIAL_INDICATOR_SUPPRESS_ALL: function () {
        u = !0;
    },
});
