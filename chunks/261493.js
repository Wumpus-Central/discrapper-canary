n.d(l, { A: () => w });
var t = n(477900),
    r = n(582128),
    o = n(503698),
    a = n.n(o),
    i = n(191348),
    s = n(939249),
    u = n(215380),
    d = n(146587);
function c(e) {
    let { preview: l, children: n, decorative: r = !1, className: o } = e;
    if (null == l) return n;
    if (r)
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: o,
            onClick: (e) => {
                (e.stopPropagation(), l.open());
            },
            children: n,
        });
    let a = l.label ?? d.intl.formatToPlainString(u.default.tFVzHp, { app: l.name });
    return (0, t.jsx)(s.D, {
        role: "button",
        "aria-label": a,
        className: o,
        onClick: (e) => {
            (e.stopPropagation(), l.open());
        },
        children: n,
    });
}
var p = n(855986),
    v = n(821609),
    m = n(950305),
    g = n(834730),
    x = n(260498),
    f = n(951178);
let h = {
        [f.q7.APP_CHANNEL]: "app",
        [f.q7.VOICE_CHANNEL]: "app",
        [f.q7.ACTIVITY]: "app",
        [f.q7.OVERLAY]: "overlay",
        [f.q7.PROFILE_WIDGET]: "profile_widget",
        [f.q7.BOT]: "bot",
        [f.q7.APPLICATION_COMMANDS]: "bot",
        [f.q7.AUTOMOD]: "automod",
    },
    j = ["app", "bot", "profile_widget", "overlay", "automod"],
    A = {
        app: u.default.BM4Ymz,
        overlay: u.default["0mGHfU"],
        profile_widget: u.default.Jipr29,
        bot: u.default.EbvC13,
        automod: u.default.tiMvei,
    };
var C = n(323384),
    I = n(757789),
    _ = n(26137),
    E = n(430392),
    b = n(231483);
let N = {
    app: C.AppsIcon,
    overlay: I.WindowTopIcon,
    profile_widget: _.UserCircleIcon,
    bot: E.RobotIcon,
    automod: b.ShieldIcon,
};
var L = n(652215),
    S = n(98478);
function P(e) {
    let { projectId: l, preview: n = !1, className: o } = e,
        i = (0, p.bG)([x.Ay], () => (null != l ? x.Ay.getProject(l) : void 0), [l]),
        s = n ? (i?.preview_supported_surfaces ?? i?.supported_surfaces) : i?.supported_surfaces,
        c = r.useMemo(() => {
            let e;
            return ((e = new Set((s ?? []).map((e) => h[e]))), j.filter((l) => e.has(l)))[0] ?? null;
        }, [s]),
        g = i?.install_scope === "user";
    return null != c || g
        ? (0, t.jsx)(v.N, {
              theme: L.NJ8.DARK,
              children: (e) =>
                  (0, t.jsxs)("ul", {
                      className: a()(S._A, e, o),
                      children: [
                          null != c ? (0, t.jsx)(R, { icon: N[c], label: d.intl.string(A[c]) }) : null,
                          g ? (0, t.jsx)(R, { icon: m.UserIcon, label: d.intl.string(u.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function R(e) {
    let { icon: l, label: n } = e;
    return (0, t.jsxs)("li", {
        className: S.Tc,
        children: [
            (0, t.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(g.E, { className: S.Pf, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
var y = n(41799);
function w(e) {
    let {
        projectId: l,
        coverURL: n,
        renderCover: r,
        coverAction: o,
        preview: s,
        previewTags: u = !1,
        icon: d,
        name: p,
        description: v,
        notice: m,
        footer: g,
        inModal: x = !1,
        cardRef: f,
        onMouseEnter: h,
        onMouseLeave: j,
        onClick: A,
        onMouseDown: C,
        onContextMenu: I,
    } = e;
    return (0, t.jsxs)("div", {
        ref: f,
        className: a()(y.Nr, { [y.nR]: x, [y.PL]: null != s }),
        "data-conjure-project-id": l ?? void 0,
        onMouseEnter: h,
        onMouseLeave: j,
        onClick: A,
        onMouseDown: C,
        onContextMenu: I,
        children: [
            null != r
                ? r(y.Iv)
                : (0, t.jsx)(c, {
                      preview: s,
                      decorative: null != o,
                      children: (0, t.jsx)(i.C, { coverURL: n ?? null, seedId: l ?? "", started: !0, className: y.Iv }),
                  }),
            null != o ? (0, t.jsx)("div", { className: a()(y.Ag, { [y.H5]: null != s }), children: o }) : null,
            (0, t.jsx)(P, { projectId: l, preview: u, className: y._A }),
            (0, t.jsxs)("div", {
                className: y.Qs,
                children: [
                    (0, t.jsx)("div", {
                        className: y.Kk,
                        children: (0, t.jsx)(c, { preview: s, decorative: !0, children: d }),
                    }),
                    (0, t.jsxs)("div", {
                        className: y.Qq,
                        children: [(0, t.jsx)(c, { preview: s, className: y.gz, children: p }), v],
                    }),
                    m,
                ],
            }),
            null != g ? (0, t.jsx)("div", { className: y.qr, children: g }) : null,
        ],
    });
}
