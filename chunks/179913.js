i.d(e, { A: () => g });
var s = i(607399),
    o = i(855986),
    n = i(73153),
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
    p = {},
    c = !0,
    u = {},
    d = !1;
function h() {
    if (((u = {}), !c))
        for (let [t, e] of Object.entries(l)) {
            let i = !1 !== a[t];
            if (((u[t] = i), i && null != e.prerequisites)) for (let i of e.prerequisites) !1 !== a[i] && (u[t] = !1);
        }
}
class f extends o.Ay.Store {
    static displayName = "TutorialIndicatorStore";
    initialize() {
        (h(), this.mustEmitChanges((t) => "CONNECTION_OPEN" !== t.type), this.waitFor(r.A));
    }
    shouldShow(t) {
        return !(!d || c || (s.Fr && ["writing-messages", "organize-by-topic"].includes(t))) && (u[t] || !1);
    }
    shouldShowAnyIndicators() {
        return !c;
    }
    getIndicators() {
        return p;
    }
    getData() {
        return l;
    }
    getDefinition(t) {
        let e = this.getData();
        return null != e ? e[t] : null;
    }
}
let g = new f(n.h, {
    CONNECTION_OPEN: function (t) {
        let { tutorial: e } = t;
        ((d = !0),
            (c = !0),
            (a = {}),
            null != e && ((c = e.indicators_suppressed), e.indicators_confirmed.forEach((t) => (a[t] = !1))),
            h());
    },
    CONNECTION_CLOSED: function () {
        d = !1;
    },
    TUTORIAL_INDICATOR_DISMISS: function (t) {
        ((a = { ...a, [t.tutorialId]: !1 }), (p = { ...p }), delete p[t.tutorialId], h());
    },
    TUTORIAL_INDICATOR_SHOW: function (t) {
        p = { ...p, [t.tutorialId]: t.renderData };
    },
    TUTORIAL_INDICATOR_HIDE: function (t) {
        ((p = { ...p }), delete p[t.tutorialId]);
    },
    TUTORIAL_INDICATOR_SUPPRESS_ALL: function () {
        c = !0;
    },
});
