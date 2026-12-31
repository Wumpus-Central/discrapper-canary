l.d(n, { f4: () => j, zT: () => g, Ay: () => I });
var t = l(477900),
    i = l(582128),
    r = l(474047),
    o = l(362907),
    a = l(43990),
    u = l(152367),
    d = l(100663),
    c = l(995377),
    s = l(32639),
    A = l(95264),
    p = l(652215),
    f = l(215380),
    x = l(146587),
    C = l(730201);
function P(e) {
    let { applicationId: n, creator: l, remixProject: i, editProject: r, guildId: o, onClose: P } = e;
    return (0, t.jsx)("div", {
        className: C.qr,
        children: (0, t.jsxs)("div", {
            className: C.OZ,
            children: [
                null != l
                    ? (0, t.jsx)("div", {
                          className: C.xL,
                          children: (0, t.jsx)(c.Ay, {
                              creator: l,
                              guildId: o,
                              surface: "bot",
                              color: "text-subtle",
                              nameColor: "text-default",
                              onOpenCreatorProfile: function () {
                                  null != l &&
                                      (P(),
                                      (0, d.openUserProfileModal)({
                                          userId: l.id,
                                          guildId: o ?? void 0,
                                          appContext: p.BRT.APP,
                                      }));
                              },
                              onBeforeOpenConjure: P,
                          }),
                      })
                    : (0, t.jsx)("span", {}),
                null != r
                    ? (0, t.jsx)(a.$, {
                          size: "sm",
                          variant: "secondary",
                          icon: u.MagicWandIcon,
                          text: x.intl.string(x.t.bt75uw),
                          onClick: function () {
                              null != r && (P(), (0, s.A)(r, n));
                          },
                      })
                    : null != i
                      ? (0, t.jsx)(a.$, {
                            size: "sm",
                            variant: "primary",
                            text: x.intl.string(f.default.XWgAfc),
                            onClick: function () {
                                null != i && null != o && (P(), (0, A.A)(i, o));
                            },
                        })
                      : null,
            ],
        }),
    });
}
let g = C.IF,
    j = C.modalCard;
function I(e) {
    let { user: n, guildId: l, onClose: i } = e,
        o = (0, r.A)(n, "ConjureBotProfileFooter");
    return null == o ? null : (0, t.jsx)(v, { application: o, guildId: l ?? null, onClose: i });
}
function v(e) {
    let { application: n, guildId: l, onClose: r } = e,
        a = (0, o.A)(n, l),
        u = i.useCallback(() => r?.(), [r]);
    return null == a
        ? null
        : (0, t.jsx)(P, {
              applicationId: n.id,
              creator: a.creator,
              remixProject: a.remixProject,
              editProject: a.editProject,
              guildId: l,
              onClose: u,
          });
}
