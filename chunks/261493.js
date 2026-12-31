l.d(n, { A: () => k });
var t = l(477900),
    r = l(582128),
    o = l(503698),
    a = l.n(o),
    i = l(191348),
    s = l(939249),
    u = l(215380),
    c = l(146587);
function d(e) {
    let { preview: n, children: l, decorative: r = !1, className: o } = e;
    if (null == n) return l;
    if (r)
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: o,
            onClick: (e) => {
                (e.stopPropagation(), n.open());
            },
            children: l,
        });
    let a = n.label ?? c.intl.formatToPlainString(u.default.tFVzHp, { app: n.name });
    return (0, t.jsx)(s.D, {
        role: "button",
        "aria-label": a,
        className: o,
        onClick: (e) => {
            (e.stopPropagation(), n.open());
        },
        children: l,
    });
}
var p = l(855986),
    v = l(821609),
    m = l(950305),
    j = l(834730),
    g = l(260498),
    f = l(951178);
let x = {
        [f.q7.APP_CHANNEL]: "app",
        [f.q7.VOICE_CHANNEL]: "app",
        [f.q7.ACTIVITY]: "app",
        [f.q7.OVERLAY]: "overlay",
        [f.q7.PROFILE_WIDGET]: "profile_widget",
        [f.q7.BOT]: "bot",
        [f.q7.APPLICATION_COMMANDS]: "bot",
        [f.q7.AUTOMOD]: "automod",
    },
    h = ["app", "bot", "profile_widget", "overlay", "automod"],
    C = {
        app: u.default.BM4Ymz,
        overlay: u.default["0mGHfU"],
        profile_widget: u.default.Jipr29,
        bot: u.default.EbvC13,
        automod: u.default.tiMvei,
    };
var A = l(323384),
    _ = l(757789),
    I = l(26137),
    E = l(430392),
    N = l(231483);
let b = {
    app: A.AppsIcon,
    overlay: _.WindowTopIcon,
    profile_widget: I.UserCircleIcon,
    bot: E.RobotIcon,
    automod: N.ShieldIcon,
};
var L = l(652215),
    P = l(98478);
function w(e) {
    let { projectId: n, preview: l = !1, className: o } = e,
        i = (0, p.bG)([g.Ay], () => (null != n ? g.Ay.getProject(n) : void 0), [n]),
        s = l ? (i?.preview_supported_surfaces ?? i?.supported_surfaces) : i?.supported_surfaces,
        d = r.useMemo(() => {
            let e;
            return ((e = new Set((s ?? []).map((e) => x[e]))), h.filter((n) => e.has(n)))[0] ?? null;
        }, [s]),
        j = i?.install_scope === "user";
    return null != d || j
        ? (0, t.jsx)(v.N, {
              theme: L.NJ8.DARK,
              children: (e) =>
                  (0, t.jsxs)("ul", {
                      className: a()(P._A, e, o),
                      children: [
                          null != d ? (0, t.jsx)(H, { icon: b[d], label: c.intl.string(C[d]) }) : null,
                          j ? (0, t.jsx)(H, { icon: m.UserIcon, label: c.intl.string(u.default.KxFFKT) }) : null,
                      ],
                  }),
          })
        : null;
}
function H(e) {
    let { icon: n, label: l } = e;
    return (0, t.jsxs)("li", {
        className: P.Tc,
        children: [
            (0, t.jsx)(n, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, t.jsx)(j.E, { className: P.Pf, variant: "body-xs/medium", color: "none", children: l }),
        ],
    });
}
var R = l(41799);
function k(e) {
    let {
        projectId: n,
        coverURL: l,
        renderCover: r,
        coverAction: o,
        preview: s,
        previewTags: u = !1,
        icon: c,
        name: p,
        description: v,
        notice: m,
        footer: j,
        inModal: g = !1,
        cardRef: f,
        onMouseEnter: x,
        onMouseLeave: h,
        onClick: C,
        onMouseDown: A,
        onContextMenu: _,
    } = e;
    return (0, t.jsxs)("div", {
        ref: f,
        className: a()(R.Nr, { [R.nR]: g, [R.PL]: null != s }),
        "data-conjure-project-id": n ?? void 0,
        onMouseEnter: x,
        onMouseLeave: h,
        onClick: C,
        onMouseDown: A,
        onContextMenu: _,
        children: [
            null != r
                ? r(R.Iv)
                : (0, t.jsx)(d, {
                      preview: s,
                      decorative: null != o,
                      children: (0, t.jsx)(i.C, { coverURL: l ?? null, seedId: n ?? "", started: !0, className: R.Iv }),
                  }),
            null != o ? (0, t.jsx)("div", { className: a()(R.Ag, { [R.H5]: null != s }), children: o }) : null,
            (0, t.jsx)(w, { projectId: n, preview: u, className: R._A }),
            (0, t.jsxs)("div", {
                className: R.Qs,
                children: [
                    (0, t.jsx)("div", {
                        className: R.Kk,
                        children: (0, t.jsx)(d, { preview: s, decorative: !0, children: c }),
                    }),
                    (0, t.jsxs)("div", {
                        className: R.Qq,
                        children: [(0, t.jsx)(d, { preview: s, className: R.gz, children: p }), v],
                    }),
                    m,
                ],
            }),
            null != j ? (0, t.jsx)("div", { className: R.qr, children: j }) : null,
        ],
    });
}
