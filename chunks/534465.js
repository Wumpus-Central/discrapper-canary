var i = e(477900);
e(582128);
var l = e(350835),
    a = e(192308),
    r = e(477782),
    s = e(672979),
    o = e(20805),
    c = e(409626),
    u = e(692969),
    d = e(146587);
function A(t) {
    let { user: n, activity: e, entry: i } = t;
    return null != i
        ? { applicationId: (0, o.zD)(i) ? i.extra.application_id : void 0, sourceUserId: i.author_id }
        : null != e
          ? {
                applicationId: e.type === l.$.PLAYING && null != e.application_id ? e.application_id : void 0,
                sourceUserId: n.id,
            }
          : { applicationId: void 0, sourceUserId: void 0 };
}
e.d(
    n,
    {},
    {
        Ay: function (t) {
            let { user: n, activity: e, entry: l, onAction: a, isMenuOpen: s, appContext: o } = t,
                { applicationId: x, sourceUserId: _ } = A({ activity: e, entry: l, user: n }),
                p = (0, u.A)({
                    location: "UserProfileActivityContextMenu",
                    source: c.GameProfileSources.UserProfileCardContextMenu,
                    trackEntryPointImpression: s,
                    applicationId: x,
                    sourceUserId: _,
                    appContext: o,
                });
            return null == p
                ? null
                : (0, i.jsx)(r.Dr, {
                      id: "game-profile",
                      label: d.intl.string(d.t.ajHoOr),
                      action: (t) => {
                          (a?.({ action: "PRESS_VIEW_GAME_PROFILE_MENU_ITEM" }), p(t));
                      },
                  });
        },
        UE: A,
        gA: function (t) {
            let { activity: n, entry: l } = t,
                c = null != n && (0, s.A)(n),
                u = null != l && (0, o.zD)(l);
            return c || u
                ? (0, i.jsx)(r.Dr, {
                      id: "game-detection-report-issue",
                      label: d.intl.string(d.t.qP2cXd),
                      action: function () {
                          return (0, a.mM)(async () => {
                              let { default: t } = await Promise.all([
                                  e.e(646103),
                                  e.e(568035),
                                  e.e(268582),
                                  e.e(733771),
                                  e.e(946039),
                                  e.e(627495),
                              ]).then(e.bind(e, 651930));
                              return null != n
                                  ? (e) =>
                                        (0, i.jsx)(t, {
                                            ...e,
                                            detected: { name: n.name, applicationId: n.application_id },
                                        })
                                  : null != l && (0, o.zD)(l)
                                    ? (n) =>
                                          (0, i.jsx)(t, {
                                              ...n,
                                              detected: {
                                                  name: l.extra.game_name,
                                                  applicationId: l.extra.application_id,
                                              },
                                          })
                                    : (n) => (0, i.jsx)(t, { ...n });
                          });
                      },
                  })
                : null;
        },
    },
);
