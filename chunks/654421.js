n.d(l, { f4: () => m, zT: () => k, Ay: () => _ });
var t = n(477900),
    i = n(582128),
    r = n(474047),
    o = n(316980),
    a = n(325137),
    u = n(781105);
let d = "ConjureBotProfileFooter";
var c = n(939249),
    s = n(825484),
    A = n(43990),
    p = n(152367),
    x = n(100663),
    j = n(881116),
    P = n(318774),
    f = n(32639),
    g = n(95264),
    C = n(652215),
    I = n(215380),
    b = n(146587),
    h = n(730201);
function v(e) {
    let { applicationId: l, creator: n, remixProject: i, editProject: r, guildId: o, onClose: a } = e;
    return (0, t.jsxs)("div", {
        className: h.qr,
        children: [
            (0, t.jsx)("div", { className: h.xX, children: (0, t.jsx)(P.Al, {}) }),
            (0, t.jsxs)("div", {
                className: h.OZ,
                children: [
                    null != n
                        ? (0, t.jsx)(c.D, {
                              className: h.xL,
                              onClick: function () {
                                  null != n &&
                                      (a(),
                                      (0, x.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: o ?? void 0,
                                          appContext: C.BRT.APP,
                                      }));
                              },
                              children: (0, t.jsx)(j.A, { creator: n, guildId: o }),
                          })
                        : (0, t.jsx)("span", {}),
                    null != r || null != i
                        ? (0, t.jsxs)(s.e, {
                              size: "sm",
                              wrap: !1,
                              children: [
                                  null != r
                                      ? (0, t.jsx)(A.$, {
                                            variant: "secondary",
                                            icon: p.MagicWandIcon,
                                            text: b.intl.string(b.t.bt75uw),
                                            onClick: function () {
                                                null != r && (a(), (0, f.A)(r, l));
                                            },
                                        })
                                      : null,
                                  null != i
                                      ? (0, t.jsx)(A.$, {
                                            variant: "secondary",
                                            text: b.intl.string(I.default.XWgAfc),
                                            onClick: function () {
                                                null != i && null != o && (a(), (0, g.A)(i, o));
                                            },
                                        })
                                      : null,
                              ],
                          })
                        : null,
                ],
            }),
        ],
    });
}
let k = h.IF,
    m = h.Eb;
function _(e) {
    let { user: l, guildId: n, onClose: i } = e,
        o = (0, r.A)(l, "ConjureBotProfileFooter");
    return null == o ? null : (0, t.jsx)(D, { application: o, guildId: n ?? null, onClose: i });
}
function D(e) {
    let l,
        n,
        r,
        { application: c, guildId: s, onClose: A } = e,
        p =
            ((l = (0, a.A)(s, d)),
            (0, u.NJ)(!1, d),
            (n = l && !0),
            (r = (0, o.A)(n ? c : null, s, n)),
            !n || (null == r.creator && r.isSettled) ? null : r),
        x = i.useCallback(() => A?.(), [A]);
    return null == p
        ? null
        : (0, t.jsx)(v, {
              applicationId: c.id,
              creator: p.creator,
              remixProject: p.remixProject,
              editProject: p.editProject,
              guildId: s,
              onClose: x,
          });
}
