o.d(l, { A: () => x });
var t = o(477900),
    n = o(582128),
    a = o(503698),
    r = o.n(a),
    u = o(855986),
    s = o(950305),
    i = o(834730),
    p = o(260498),
    d = o(951178),
    c = o(258576),
    f = o(146587);
let A = {
        [d.q7.APP_CHANNEL]: "app",
        [d.q7.VOICE_CHANNEL]: "app",
        [d.q7.ACTIVITY]: "app",
        [d.q7.OVERLAY]: "overlay",
        [d.q7.PROFILE_WIDGET]: "profile_widget",
        [d.q7.BOT]: "bot",
        [d.q7.APPLICATION_COMMANDS]: "bot",
        [d.q7.AUTOMOD]: "automod",
    },
    _ = ["app", "bot", "profile_widget", "overlay", "automod"],
    b = {
        app: c.default.BM4Ymz,
        overlay: c.default["0mGHfU"],
        profile_widget: c.default.Jipr29,
        bot: c.default.EbvC13,
        automod: c.default.tiMvei,
    };
var v = o(323384),
    m = o(757789),
    C = o(26137),
    I = o(430392),
    h = o(231483);
let g = {
    app: v.AppsIcon,
    overlay: m.WindowTopIcon,
    profile_widget: C.UserCircleIcon,
    bot: I.RobotIcon,
    automod: h.ShieldIcon,
};
var w = o(98478);
function x(e) {
    let { projectId: l, size: o, onCover: a, preview: i = !1, className: d } = e,
        v = (0, u.bG)([p.Ay], () => (null != l ? p.Ay.getProject(l) : void 0), [l]),
        m = i ? (v?.preview_supported_surfaces ?? v?.supported_surfaces) : v?.supported_surfaces,
        C = n.useMemo(() => {
            let e;
            return ((e = new Set((m ?? []).map((e) => A[e]))), _.filter((l) => e.has(l)))[0] ?? null;
        }, [m]),
        I = v?.install_scope === "user";
    return null != C || I
        ? (0, t.jsxs)("ul", {
              className: r()(w.tags, w[o], { [w.onCover]: a }, d),
              children: [
                  null != C ? (0, t.jsx)(E, { icon: g[C], label: f.intl.string(b[C]) }) : null,
                  I ? (0, t.jsx)(E, { icon: s.UserIcon, label: f.intl.string(c.default.KxFFKT) }) : null,
              ],
          })
        : null;
}
function E(e) {
    let { icon: l, label: o } = e;
    return (0, t.jsxs)("li", {
        className: w.tag,
        children: [
            (0, t.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(i.E, { className: w.label, variant: "body-xs/medium", color: "none", children: o }),
        ],
    });
}
