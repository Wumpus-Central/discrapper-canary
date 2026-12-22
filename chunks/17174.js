l.d(n, { f4: () => y, zT: () => _, Ay: () => D });
var t = l(477900),
    i = l(582128),
    r = l(474047),
    o = l(316980),
    a = l(325137),
    u = l(855986),
    d = l(945810);
let c = (0, d.mj)({
        name: "2026-10-conjure-mobile",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: {
            1: { enabled: !1 },
            2: { enabled: !0, entryPoint: "you_bar" },
            3: { enabled: !0, entryPoint: "profile" },
        },
    }),
    s = "ConjureBotProfileFooter";
var p = l(939249),
    A = l(825484),
    x = l(43990),
    j = l(152367),
    P = l(100663),
    f = l(881116),
    g = l(318774),
    C = l(32639),
    b = l(95264),
    I = l(652215),
    m = l(215380),
    v = l(146587),
    h = l(730201);
function k(e) {
    let { applicationId: n, creator: l, remixProject: i, editProject: r, guildId: o, onClose: a } = e;
    return (0, t.jsxs)("div", {
        className: h.qr,
        children: [
            (0, t.jsx)("div", { className: h.xX, children: (0, t.jsx)(g.Al, {}) }),
            (0, t.jsxs)("div", {
                className: h.OZ,
                children: [
                    null != l
                        ? (0, t.jsx)(p.D, {
                              className: h.xL,
                              onClick: function () {
                                  null != l &&
                                      (a(),
                                      (0, P.openUserProfileModal)({
                                          userId: l.id,
                                          guildId: o ?? void 0,
                                          appContext: I.BRT.APP,
                                      }));
                              },
                              children: (0, t.jsx)(f.A, { creator: l, guildId: o }),
                          })
                        : (0, t.jsx)("span", {}),
                    null != r || null != i
                        ? (0, t.jsxs)(A.e, {
                              size: "sm",
                              wrap: !1,
                              children: [
                                  null != r
                                      ? (0, t.jsx)(x.$, {
                                            variant: "secondary",
                                            icon: j.MagicWandIcon,
                                            text: v.intl.string(v.t.bt75uw),
                                            onClick: function () {
                                                null != r && (a(), (0, C.A)(r, n));
                                            },
                                        })
                                      : null,
                                  null != i
                                      ? (0, t.jsx)(x.$, {
                                            variant: "secondary",
                                            text: v.intl.string(m.default.XWgAfc),
                                            onClick: function () {
                                                null != i && null != o && (a(), (0, b.A)(i, o));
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
let _ = h.IF,
    y = h.Eb;
function D(e) {
    let { user: n, guildId: l, onClose: i } = e,
        o = (0, r.A)(n, "ConjureBotProfileFooter");
    return null == o ? null : (0, t.jsx)(S, { application: o, guildId: l ?? null, onClose: i });
}
function S(e) {
    let n,
        l,
        r,
        { application: c, guildId: p, onClose: A } = e,
        x =
            ((n = (0, a.A)(p, s)),
            (0, u.bG)([d.Bt], () => !1, [!1, s]),
            (l = n && !0),
            (r = (0, o.A)(l ? c : null, p, l)),
            !l || (null == r.creator && r.isSettled) ? null : r),
        j = i.useCallback(() => A?.(), [A]);
    return null == x
        ? null
        : (0, t.jsx)(k, {
              applicationId: c.id,
              creator: x.creator,
              remixProject: x.remixProject,
              editProject: x.editProject,
              guildId: p,
              onClose: j,
          });
}
