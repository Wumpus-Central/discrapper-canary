n.d(l, { f4: () => v, zT: () => I, Ay: () => b });
var t = n(477900),
    i = n(582128),
    r = n(474047),
    o = n(362907),
    a = n(939249),
    u = n(43990),
    d = n(152367),
    c = n(100663),
    s = n(881116),
    A = n(318774),
    p = n(32639),
    x = n(95264),
    C = n(652215),
    g = n(215380),
    j = n(146587),
    f = n(730201);
function P(e) {
    let { applicationId: l, creator: n, isCopy: i = !1, remixProject: r, editProject: o, guildId: P, onClose: I } = e;
    return (0, t.jsxs)("div", {
        className: f.qr,
        children: [
            (0, t.jsx)("div", { className: f.xX, children: (0, t.jsx)(A.Al, {}) }),
            (0, t.jsxs)("div", {
                className: f.OZ,
                children: [
                    null != n
                        ? (0, t.jsx)(a.D, {
                              className: f.xL,
                              onClick: function () {
                                  null != n &&
                                      (I(),
                                      (0, c.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: P ?? void 0,
                                          appContext: C.BRT.APP,
                                      }));
                              },
                              children: (0, t.jsx)(s.A, { creator: n, isCopy: i, guildId: P }),
                          })
                        : (0, t.jsx)("span", {}),
                    null != o
                        ? (0, t.jsx)(u.$, {
                              size: "sm",
                              variant: "secondary",
                              icon: d.MagicWandIcon,
                              text: j.intl.string(j.t.bt75uw),
                              onClick: function () {
                                  null != o && (I(), (0, p.A)(o, l));
                              },
                          })
                        : null != r
                          ? (0, t.jsx)(u.$, {
                                size: "sm",
                                variant: "secondary",
                                text: j.intl.string(g.default.XWgAfc),
                                onClick: function () {
                                    null != r && null != P && (I(), (0, x.A)(r, P));
                                },
                            })
                          : null,
                ],
            }),
        ],
    });
}
let I = f.IF,
    v = f.Eb;
function b(e) {
    let { user: l, guildId: n, onClose: i } = e,
        o = (0, r.A)(l, "ConjureBotProfileFooter");
    return null == o ? null : (0, t.jsx)(h, { application: o, guildId: n ?? null, onClose: i });
}
function h(e) {
    let { application: l, guildId: n, onClose: r } = e,
        a = (0, o.A)(l, n),
        u = i.useCallback(() => r?.(), [r]);
    return null == a
        ? null
        : (0, t.jsx)(P, {
              applicationId: l.id,
              creator: a.creator,
              isCopy: null != a.originalCreator,
              remixProject: a.remixProject,
              editProject: a.editProject,
              guildId: n,
              onClose: u,
          });
}
