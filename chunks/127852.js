function n(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
}
function l(e) {
    return "details" === e || "members" === e;
}
a.d(
    t,
    {},
    {
        k: function (e) {
            if (!n(e) || !l(e.panel) || "boolean" != typeof e.open) throw Error("Invalid Cap panel state");
            let t = { panel: e.panel, open: e.open };
            if (null != e.detailsTabs) {
                if (!n(e.detailsTabs)) throw Error("Invalid Cap Details tabs");
                let a = {};
                for (let [t, n] of Object.entries(e.detailsTabs)) {
                    if ("cap-details-info" !== n && "cap-details-artifacts" !== n && "cap-details-history" !== n)
                        throw Error("Invalid Cap Details tab");
                    a[t] = n;
                }
                t.detailsTabs = a;
            }
            if (null != e.threadPanels) {
                if (!n(e.threadPanels)) throw Error("Invalid Cap thread panels");
                let a = {};
                for (let [t, s] of Object.entries(e.threadPanels)) {
                    if (!n(s) || !l(s.panel) || "boolean" != typeof s.open) throw Error("Invalid Cap thread panel");
                    a[t] = { panel: s.panel, open: s.open };
                }
                t.threadPanels = a;
            }
            return t;
        },
    },
);
