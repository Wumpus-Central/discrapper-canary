n.d(l, { A: () => H });
var t = n(477900),
    r = n(582128),
    o = n(503698),
    i = n.n(o),
    a = n(191348),
    s = n(939249),
    u = n(817784),
    d = n(146587);
function c(e) {
    let { preview: l, children: n, decorative: r = !1 } = e;
    return null == l
        ? n
        : (0, t.jsx)(s.D, {
              role: "button",
              "aria-label": d.intl.formatToPlainString(u.default.tFVzHp, { app: l.name }),
              tabIndex: r ? -1 : 0,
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
    h = n(260498),
    f = n(951178);
let A = {
        [f.q7.APP_CHANNEL]: "app",
        [f.q7.VOICE_CHANNEL]: "app",
        [f.q7.ACTIVITY]: "app",
        [f.q7.OVERLAY]: "overlay",
        [f.q7.PROFILE_WIDGET]: "profile_widget",
        [f.q7.BOT]: "bot",
        [f.q7.APPLICATION_COMMANDS]: "bot",
        [f.q7.AUTOMOD]: "automod",
    },
    x = ["app", "bot", "profile_widget", "overlay", "automod"],
    j = {
        app: u.default.BM4Ymz,
        overlay: u.default["0mGHfU"],
        profile_widget: u.default.Jipr29,
        bot: u.default.EbvC13,
        automod: u.default.tiMvei,
    };
var I = n(323384),
    C = n(757789),
    _ = n(26137),
    E = n(430392),
    b = n(231483);
let N = {
    app: I.AppsIcon,
    overlay: C.WindowTopIcon,
    profile_widget: _.UserCircleIcon,
    bot: E.RobotIcon,
    automod: b.ShieldIcon,
};
var L = n(652215),
    P = n(98478);
function R(e) {
    let { projectId: l, preview: n = !1, className: o } = e,
        a = (0, p.bG)([h.Ay], () => (null != l ? h.Ay.getProject(l) : void 0), [l]),
        s = n ? (a?.preview_supported_surfaces ?? a?.supported_surfaces) : a?.supported_surfaces,
        c = r.useMemo(() => {
            let e;
            return ((e = new Set((s ?? []).map((e) => A[e]))), x.filter((l) => e.has(l)))[0] ?? null;
        }, [s]),
        g = a?.install_scope === "user";
    return null != c || g
        ? (0, t.jsx)(v.N, {
              theme: L.NJ8.DARK,
              children: (e) =>
                  (0, t.jsxs)("ul", {
                      className: i()(P._A, e, o),
                      children: [
                          null != c ? (0, t.jsx)(w, { icon: N[c], label: d.intl.string(j[c]) }) : null,
                          g ? (0, t.jsx)(w, { icon: m.UserIcon, label: d.intl.string(u.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function w(e) {
    let { icon: l, label: n } = e;
    return (0, t.jsxs)("li", {
        className: P.Tc,
        children: [
            (0, t.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(g.E, { className: P.Pf, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
var S = n(41799);
function H(e) {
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
        inModal: h = !1,
        cardRef: f,
        onMouseEnter: A,
        onMouseLeave: x,
        onClick: j,
        onMouseDown: I,
        onContextMenu: C,
    } = e;
    return (0, t.jsxs)("div", {
        ref: f,
        className: i()(S.Nr, { [S.nR]: h }),
        "data-conjure-project-id": l ?? void 0,
        onMouseEnter: A,
        onMouseLeave: x,
        onClick: j,
        onMouseDown: I,
        onContextMenu: C,
        children: [
            null != r
                ? r(S.Iv)
                : (0, t.jsx)(c, {
                      preview: s,
                      children: (0, t.jsx)(a.C, { coverURL: n ?? null, seedId: l ?? "", started: !0, className: S.Iv }),
                  }),
            null != o ? (0, t.jsx)("div", { className: i()(S.Ag, { [S.H5]: null != s }), children: o }) : null,
            (0, t.jsx)(R, { projectId: l, preview: u, className: S._A }),
            (0, t.jsxs)("div", {
                className: S.Qs,
                children: [
                    (0, t.jsx)("div", {
                        className: S.Kk,
                        children: (0, t.jsx)(c, { preview: s, decorative: !0, children: d }),
                    }),
                    (0, t.jsxs)("div", {
                        className: S.Qq,
                        children: [(0, t.jsx)(c, { preview: s, decorative: !0, children: p }), v],
                    }),
                    m,
                ],
            }),
            null != g ? (0, t.jsx)("div", { className: S.qr, children: g }) : null,
        ],
    });
}
