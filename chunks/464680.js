n.d(e, { A: () => q });
var r = n(477900),
    s = n(582128),
    i = n(503698),
    t = n.n(i),
    a = n(927404),
    o = n(855986),
    u = n(821609),
    d = n(950305),
    c = n(834730),
    p = n(260498),
    A = n(951178),
    v = n(258576),
    m = n(146587);
let h = {
        [A.q7.APP_CHANNEL]: "app",
        [A.q7.VOICE_CHANNEL]: "app",
        [A.q7.ACTIVITY]: "app",
        [A.q7.OVERLAY]: "overlay",
        [A.q7.PROFILE_WIDGET]: "profile_widget",
        [A.q7.BOT]: "bot",
        [A.q7.APPLICATION_COMMANDS]: "bot",
        [A.q7.AUTOMOD]: "automod",
    },
    x = ["app", "bot", "profile_widget", "overlay", "automod"],
    I = {
        app: v.default.BM4Ymz,
        overlay: v.default["0mGHfU"],
        profile_widget: v.default.Jipr29,
        bot: v.default.EbvC13,
        automod: v.default.tiMvei,
    };
var f = n(323384),
    j = n(757789),
    g = n(26137),
    N = n(430392),
    _ = n(231483);
let C = {
    app: f.AppsIcon,
    overlay: j.WindowTopIcon,
    profile_widget: g.UserCircleIcon,
    bot: N.RobotIcon,
    automod: _.ShieldIcon,
};
var b = n(652215),
    y = n(98478);
function E(l) {
    let { projectId: e, preview: n = !1, className: i } = l,
        a = (0, o.bG)([p.Ay], () => (null != e ? p.Ay.getProject(e) : void 0), [e]),
        c = n ? (a?.preview_supported_surfaces ?? a?.supported_surfaces) : a?.supported_surfaces,
        A = s.useMemo(() => {
            let l;
            return ((l = new Set((c ?? []).map((l) => h[l]))), x.filter((e) => l.has(e)))[0] ?? null;
        }, [c]),
        f = a?.install_scope === "user";
    return null != A || f
        ? (0, r.jsx)(u.N, {
              theme: b.NJ8.DARK,
              children: (l) =>
                  (0, r.jsxs)("ul", {
                      className: t()(y._A, l, i),
                      children: [
                          null != A ? (0, r.jsx)(P, { icon: C[A], label: m.intl.string(I[A]) }) : null,
                          f ? (0, r.jsx)(P, { icon: d.UserIcon, label: m.intl.string(v.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function P(l) {
    let { icon: e, label: n } = l;
    return (0, r.jsxs)("li", {
        className: y.Tc,
        children: [
            (0, r.jsx)(e, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, r.jsx)(c.E, { className: y.Pf, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
var T = n(41799);
function q(l) {
    let {
        projectId: e,
        coverURL: n,
        renderCover: s,
        coverAction: i,
        previewTags: o = !1,
        icon: u,
        name: d,
        description: c,
        notice: p,
        footer: A,
        inModal: v = !1,
        cardRef: m,
        onMouseEnter: h,
        onMouseLeave: x,
        onClick: I,
        onMouseDown: f,
        onContextMenu: j,
    } = l;
    return (0, r.jsxs)("div", {
        ref: m,
        className: t()(T.Nr, { [T.nR]: v }),
        "data-conjure-project-id": e ?? void 0,
        onMouseEnter: h,
        onMouseLeave: x,
        onClick: I,
        onMouseDown: f,
        onContextMenu: j,
        children: [
            null != s
                ? s(T.Iv)
                : (0, r.jsx)(a.C, { coverURL: n ?? null, seedId: e ?? "", started: !0, className: T.Iv }),
            null != i ? (0, r.jsx)("div", { className: T.Ag, children: i }) : null,
            (0, r.jsx)(E, { projectId: e, preview: o, className: T._A }),
            (0, r.jsxs)("div", {
                className: T.Qs,
                children: [
                    (0, r.jsx)("div", { className: T.Kk, children: u }),
                    (0, r.jsxs)("div", { className: T.Qq, children: [d, c] }),
                    p,
                ],
            }),
            null != A ? (0, r.jsx)("div", { className: T.qr, children: A }) : null,
        ],
    });
}
