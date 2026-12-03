t.d(n, { E: () => I, A: () => N });
var l = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(855986),
    o = t(834730),
    d = t(28863),
    u = t(129230),
    c = t(559868),
    m = t(652215),
    g = t(792996);
function f() {
    u.default.track(m.HAw.CHANGE_LOG_CTA_CLICKED, { cta_type: "profile_bio", target: c.Do });
}
function x() {
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("span", { children: g.intl.string(g.t.OJmNR9) }),
            (0, l.jsx)("br", {}),
            (0, l.jsx)("br", {}),
            (0, l.jsx)("span", {
                children: g.intl.format(g.t.RCYeBL, {
                    blogHook: (e, n) =>
                        (0, l.jsx)(
                            d.Anchor,
                            { onClick: f, target: "_blank", rel: "noreferrer noopener", href: c.Do, children: e },
                            n,
                        ),
                }),
            }),
        ],
    });
}
var h = t(311016),
    p = t(692051),
    A = t(713804),
    b = t(967198),
    v = t(900179),
    y = t(165668),
    j = t(165648);
function N(e) {
    let {
            userBio: n,
            className: t,
            animateOnHoverOrFocusOnly: r = !1,
            isHoveringOrFocusing: d = !1,
            lineClamp: u = 6,
            setLineClamp: c = !0,
            textColor: m,
            userId: g,
            guildId: f,
        } = e,
        v = (0, s.bG)([b.A], () => b.A.getGuildId()),
        N = f ?? v,
        I = a.useMemo(
            () =>
                (0, h.A)(g)
                    ? (0, l.jsx)(x, {})
                    : null == n || "" === n
                      ? null
                      : (0, A.parseBioReact)(n, void 0, { guildId: N }),
            [g, n, N],
        ),
        _ = r && !d,
        C = a.useMemo(() => ({ disableAnimations: _, disableInteractions: !1 }), [_]);
    return null == I
        ? null
        : (0, l.jsx)("div", {
              className: i()(t, j.PT, y.z),
              children: (0, l.jsx)(o.E, {
                  variant: "body-sm/normal",
                  lineClamp: c ? u : void 0,
                  color: void 0 !== m ? m : void 0,
                  className: y.w,
                  children: (0, l.jsx)(p.Y.Provider, { value: C, children: I }),
              }),
          });
}
function I(e) {
    let { userBio: n, userId: t } = e;
    return (0, h.A)(t) || (null != n && "" !== n)
        ? (0, l.jsx)(v.A, { heading: g.intl.string(g.t.ZzAR2Y), hideHeading: !0, children: (0, l.jsx)(N, { ...e }) })
        : null;
}
