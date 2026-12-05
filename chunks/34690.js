var l = n(582128),
    i = n(196765),
    r = n(202863),
    s = n(652215);
let a = (0, i.v)(() => ({ isManaging: !1 }));
n.d(
    t,
    {},
    {
        AI: function (e) {
            return { ...e, object: s.ZSU.FAVORITE_GIF_CATEGORY };
        },
        Es: function () {
            return a((e) => e.isManaging);
        },
        G7: function () {
            l.useEffect(() => (a.setState({ isManaging: !0 }), () => a.setState({ isManaging: !1 })), []);
        },
        L2: function (e) {
            return (0, r.j)("GIFPicker", { autoTrackExposure: e }) && e;
        },
    },
);
