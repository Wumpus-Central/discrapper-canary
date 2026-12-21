n.d(l, { A: () => H });
var t = n(477900),
    r = n(582128),
    o = n(503698),
    a = n.n(o),
    i = n(191348),
    s = n(939249),
    u = n(334414),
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
    f = n(260498),
    j = n(951178);
let x = {
        [j.q7.APP_CHANNEL]: "app",
        [j.q7.VOICE_CHANNEL]: "app",
        [j.q7.ACTIVITY]: "app",
        [j.q7.OVERLAY]: "overlay",
        [j.q7.PROFILE_WIDGET]: "profile_widget",
        [j.q7.BOT]: "bot",
        [j.q7.APPLICATION_COMMANDS]: "bot",
        [j.q7.AUTOMOD]: "automod",
    },
    h = ["app", "bot", "profile_widget", "overlay", "automod"],
    A = {
        app: u.default.BM4Ymz,
        overlay: u.default["0mGHfU"],
        profile_widget: u.default.Jipr29,
        bot: u.default.EbvC13,
        automod: u.default.tiMvei,
    };
var C = n(323384),
    _ = n(757789),
    E = n(26137),
    I = n(430392),
    b = n(231483);
let N = {
    app: C.AppsIcon,
    overlay: _.WindowTopIcon,
    profile_widget: E.UserCircleIcon,
    bot: I.RobotIcon,
    automod: b.ShieldIcon,
};
var L = n(652215),
    P = n(98478);
function R(e) {
    let { projectId: l, preview: n = !1, className: o } = e,
        i = (0, p.bG)([f.Ay], () => (null != l ? f.Ay.getProject(l) : void 0), [l]),
        s = n ? (i?.preview_supported_surfaces ?? i?.supported_surfaces) : i?.supported_surfaces,
        c = r.useMemo(() => {
            let e;
            return ((e = new Set((s ?? []).map((e) => x[e]))), h.filter((l) => e.has(l)))[0] ?? null;
        }, [s]),
        g = i?.install_scope === "user";
    return null != c || g
        ? (0, t.jsx)(v.N, {
              theme: L.NJ8.DARK,
              children: (e) =>
                  (0, t.jsxs)("ul", {
                      className: a()(P._A, e, o),
                      children: [
                          null != c ? (0, t.jsx)(S, { icon: N[c], label: d.intl.string(A[c]) }) : null,
                          g ? (0, t.jsx)(S, { icon: m.UserIcon, label: d.intl.string(u.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function S(e) {
    let { icon: l, label: n } = e;
    return (0, t.jsxs)("li", {
        className: P.Tc,
        children: [
            (0, t.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(g.E, { className: P.Pf, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
var w = n(41799);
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
        inModal: f = !1,
        cardRef: j,
        onMouseEnter: x,
        onMouseLeave: h,
        onClick: A,
        onMouseDown: C,
        onContextMenu: _,
    } = e;
    return (0, t.jsxs)("div", {
        ref: j,
        className: a()(w.Nr, { [w.nR]: f, [w.PL]: null != s }),
        "data-conjure-project-id": l ?? void 0,
        onMouseEnter: x,
        onMouseLeave: h,
        onClick: A,
        onMouseDown: C,
        onContextMenu: _,
        children: [
            null != r
                ? r(w.Iv)
                : (0, t.jsx)(c, {
                      preview: s,
                      decorative: null != o,
                      children: (0, t.jsx)(i.C, { coverURL: n ?? null, seedId: l ?? "", started: !0, className: w.Iv }),
                  }),
            null != o ? (0, t.jsx)("div", { className: a()(w.Ag, { [w.H5]: null != s }), children: o }) : null,
            (0, t.jsx)(R, { projectId: l, preview: u, className: w._A }),
            (0, t.jsxs)("div", {
                className: w.Qs,
                children: [
                    (0, t.jsx)("div", {
                        className: w.Kk,
                        children: (0, t.jsx)(c, { preview: s, decorative: !0, children: d }),
                    }),
                    (0, t.jsxs)("div", {
                        className: w.Qq,
                        children: [(0, t.jsx)(c, { preview: s, className: w.gz, children: p }), v],
                    }),
                    m,
                ],
            }),
            null != g ? (0, t.jsx)("div", { className: w.qr, children: g }) : null,
        ],
    });
}
