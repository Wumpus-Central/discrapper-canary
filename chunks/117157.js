let n;
var l = a(855986),
    s = a(73153),
    r = a(604681),
    i = a(799704),
    d = a(127852),
    u = a(283997),
    o = a(610708),
    c = a(396055),
    p = a(881770),
    m = a(652215);
let h = { panel: "details", open: !0 };
class g extends l.Ay.PersistedStore {
    static displayName = "CapThreadPanelStore";
    static persistKey = "CapThreadPanelStore";
    initialize(e) {
        (this.waitFor(i.Ay),
            (h = e ?? { panel: "details", open: !0 }),
            (n = void 0),
            u.A.setState({ panel: h.panel, detailsFocus: null, detailsTab: "cap-details-info" }));
    }
    restoreSnapshot(e) {
        let t = (0, d.k)(e),
            a = { panel: (h = { ...h, ...t }).panel, open: h.open },
            l = "cap-details-info";
        (null != n && ((a = this.getPanel(n)), (l = this.getDetailsTab(n))),
            u.A.setState({ panel: a.panel, detailsTab: l, detailsFocus: null }),
            this.emitChange());
    }
    getState() {
        return h;
    }
    getPanel(e) {
        return h.threadPanels?.[e] ?? { panel: h.panel, open: h.open };
    }
    activateThread(e) {
        n = e;
        let t = this.getPanel(e);
        return ((h.panel !== t.panel || h.open !== t.open) && ((h = { ...h, ...t }), this.emitChange()), t);
    }
    getDetailsTab(e) {
        return h.detailsTabs?.[e] ?? "cap-details-info";
    }
    setDetailsTab(e, t) {
        if (((n = e), u.A.setState({ detailsTab: t }), this.getDetailsTab(e) === t)) return;
        let a = { ...h.detailsTabs };
        ("cap-details-info" === t ? delete a[e] : (a[e] = t), (h = { ...h, detailsTabs: a }), this.emitChange());
    }
    forgetThread(e) {
        if (
            (n === e && u.A.setState({ detailsTab: "cap-details-info" }),
            u.A.getState().detailsFocus?.channelId === e && u.A.setState({ detailsFocus: null }),
            h.detailsTabs?.[e] == null && h.threadPanels?.[e] == null)
        )
            return;
        let t = { ...h.detailsTabs };
        delete t[e];
        let a = { ...h.threadPanels };
        (delete a[e], (h = { ...h, detailsTabs: t, threadPanels: a }), this.emitChange());
    }
    setPanel(e, t) {
        let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : n;
        if (null == a) {
            ((h = { ...h, panel: e, open: t }), u.A.setState({ panel: e }), this.emitChange());
            return;
        }
        n = a;
        let l = h.threadPanels?.[a];
        l?.panel === e && l.open === t && h.panel === e && h.open === t
            ? u.A.setState({ panel: e })
            : ((h = { ...h, panel: e, open: t, threadPanels: { ...h.threadPanels, [a]: { panel: e, open: t } } }),
              u.A.setState({ panel: e }),
              this.emitChange());
    }
}
let f = new g(
    s.h,
    (0, o.Lb)("CapThreadPanelStore", {
        CAP_THREAD_REMOVE: (e) => {
            let { threadId: t } = e;
            return (f.forgetThread(t), !1);
        },
        CHANNEL_DELETE: (e) => {
            let { channel: t } = e;
            return (f.forgetThread(t.id), !1);
        },
    }),
);
a.d(
    t,
    {},
    {
        Ay: f,
        K_: function (e, t) {
            f.setDetailsTab(e, t);
        },
        Ni: function (e) {
            let t = i.Ay.getSection(e) === m.YvQ.MEMBERS;
            ((0, p.O3)(`earlier:${e}:pull_request`, !0, (t) => (0, c.ci)(e, "pull_request", t)),
                f.setPanel("details", !0, e),
                f.setDetailsTab(e, "cap-details-info"),
                u.A.setState((t) => ({
                    detailsTab: "cap-details-info",
                    detailsFocus: { channelId: e, requestId: (t.detailsFocus?.requestId ?? 0) + 1 },
                })),
                t || r.A.toggleMembersSection());
        },
        ZB: function (e) {
            let t = f.activateThread(e);
            u.A.setState({ panel: t.panel, detailsTab: f.getDetailsTab(e), detailsFocus: null });
            let a = i.Ay.getSection(e);
            (a === m.YvQ.NONE || a === m.YvQ.MEMBERS) && (a === m.YvQ.MEMBERS) !== t.open && r.A.toggleMembersSection();
        },
        dv: function (e, t) {
            let a = i.Ay.getSection(e) === m.YvQ.MEMBERS,
                n = f.getPanel(e).panel === t;
            (u.A.setState({ detailsFocus: null }), f.setPanel(t, !a || !n, e), (!a || n) && r.A.toggleMembersSection());
        },
    },
);
