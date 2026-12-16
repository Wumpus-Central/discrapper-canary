n.d(l, { A: () => y });
var t = n(477900),
    r = n(582128),
    o = n(503698),
    i = n.n(o),
    u = n(191348),
    a = n(939249),
    s = n(258576),
    d = n(146587);
function c(e) {
    let { preview: l, children: n, decorative: r = !1 } = e;
    return null == l
        ? n
        : (0, t.jsx)(a.D, {
              role: "button",
              "aria-label": d.intl.formatToPlainString(s.default.tFVzHp, { app: l.name }),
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
    f = n(834730),
    g = n(260498),
    A = n(951178);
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
    j = ["app", "bot", "profile_widget", "overlay", "automod"],
    x = {
        app: s.default.BM4Ymz,
        overlay: s.default["0mGHfU"],
        profile_widget: s.default.Jipr29,
        bot: s.default.EbvC13,
        automod: s.default.tiMvei,
    };
var I = n(323384),
    _ = n(757789),
    C = n(26137),
    E = n(430392),
    b = n(231483);
let N = {
    app: I.AppsIcon,
    overlay: _.WindowTopIcon,
    profile_widget: C.UserCircleIcon,
    bot: E.RobotIcon,
    automod: b.ShieldIcon,
};
var P = n(652215),
    L = n(98478);
function S(e) {
    let { projectId: l, preview: n = !1, className: o } = e,
        u = (0, p.bG)([g.Ay], () => (null != l ? g.Ay.getProject(l) : void 0), [l]),
        a = n ? (u?.preview_supported_surfaces ?? u?.supported_surfaces) : u?.supported_surfaces,
        c = r.useMemo(() => {
            let e;
            return ((e = new Set((a ?? []).map((e) => h[e]))), j.filter((l) => e.has(l)))[0] ?? null;
        }, [a]),
        f = u?.install_scope === "user";
    return null != c || f
        ? (0, t.jsx)(v.N, {
              theme: P.NJ8.DARK,
              children: (e) =>
                  (0, t.jsxs)("ul", {
                      className: i()(L._A, e, o),
                      children: [
                          null != c ? (0, t.jsx)(w, { icon: N[c], label: d.intl.string(x[c]) }) : null,
                          f ? (0, t.jsx)(w, { icon: m.UserIcon, label: d.intl.string(s.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function w(e) {
    let { icon: l, label: n } = e;
    return (0, t.jsxs)("li", {
        className: L.Tc,
        children: [
            (0, t.jsx)(l, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(f.E, { className: L.Pf, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
var R = n(41799);
function y(e) {
    let {
        projectId: l,
        coverURL: n,
        renderCover: r,
        coverAction: o,
        preview: a,
        previewTags: s = !1,
        icon: d,
        name: p,
        description: v,
        notice: m,
        footer: f,
        inModal: g = !1,
        cardRef: A,
        onMouseEnter: h,
        onMouseLeave: j,
        onClick: x,
        onMouseDown: I,
        onContextMenu: _,
    } = e;
    return (0, t.jsxs)("div", {
        ref: A,
        className: i()(R.Nr, { [R.nR]: g }),
        "data-conjure-project-id": l ?? void 0,
        onMouseEnter: h,
        onMouseLeave: j,
        onClick: x,
        onMouseDown: I,
        onContextMenu: _,
        children: [
            null != r
                ? r(R.Iv)
                : (0, t.jsx)(c, {
                      preview: a,
                      children: (0, t.jsx)(u.C, { coverURL: n ?? null, seedId: l ?? "", started: !0, className: R.Iv }),
                  }),
            null != o ? (0, t.jsx)("div", { className: i()(R.Ag, { [R.H5]: null != a }), children: o }) : null,
            (0, t.jsx)(S, { projectId: l, preview: s, className: R._A }),
            (0, t.jsxs)("div", {
                className: R.Qs,
                children: [
                    (0, t.jsx)("div", {
                        className: R.Kk,
                        children: (0, t.jsx)(c, { preview: a, decorative: !0, children: d }),
                    }),
                    (0, t.jsxs)("div", {
                        className: R.Qq,
                        children: [(0, t.jsx)(c, { preview: a, decorative: !0, children: p }), v],
                    }),
                    m,
                ],
            }),
            null != f ? (0, t.jsx)("div", { className: R.qr, children: f }) : null,
        ],
    });
}
