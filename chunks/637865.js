i.d(a, { A: () => $ });
var s = i(477900);
i(582128);
var n = i(793574),
    l = i(688810),
    t = i(20805),
    r = i(351638),
    c = i(503698),
    o = i.n(c),
    d = i(681154),
    x = i(647092),
    _ = i(696292),
    m = i(939249),
    p = i(325158),
    j = i(623671),
    A = i(261020),
    u = i(468581),
    h = i(322789),
    y = i(363670),
    E = i(977001),
    I = i(514243),
    N = i(506326),
    S = i(299846),
    v = i(915089),
    C = i(409626),
    T = i(692969),
    R = i(932413),
    P = i(92240),
    f = i(257367),
    g = i(946356),
    b = i(939496),
    O = i(624951),
    M = i(584904),
    k = i(531648),
    G = i(695311),
    L = i(518477),
    U = i(272984),
    V = i(996988),
    z = i(260155);
function w(e) {
    let { user: a, entry: i, header: n, className: t, onClose: r } = e,
        c = (0, v.GV)(),
        { themeType: x } = (0, b.E)(),
        { largeImage: A } = (0, p.nO)({ entry: i, showCoverImage: !1, trackingSource: "user_profile_gaming_entry" }),
        { appName: u, activity: y } = (0, S.u)(i),
        I = (0, T.A)({
            location: "UserProfileRecentActivityCard",
            applicationId: i.extra.application_id,
            source: C.GameProfileSources.UserProfile,
            sourceUserId: a.id,
            trackEntryPointImpression: !0,
        }),
        { analyticsLocations: G } = (0, l.Ay)(),
        U = (0, P.A)({ display: "recent", user: a, entry: i, analyticsLocations: G }),
        w = (0, f.A)({ userId: a.id, onAction: U });
    return null == I
        ? (0, s.jsx)("article", {
              "aria-labelledby": c,
              children: (0, s.jsxs)(g.A.Overlay, {
                  className: o()(z.Nr, t),
                  ref: w,
                  children: [
                      n,
                      (0, s.jsx)("div", {
                          className: z.rf,
                          children: (0, s.jsxs)("div", {
                              className: z.Qs,
                              children: [
                                  (0, s.jsx)(j.d, { image: A, size: j.w.SIZE_60, className: z.Sl }),
                                  (0, s.jsx)("div", {
                                      className: z.zH,
                                      children: (0, s.jsx)("div", {
                                          children: (0, s.jsx)(k.Q, { variant: "heading-xs/semibold", text: u, id: c }),
                                      }),
                                  }),
                              ],
                          }),
                      }),
                  ],
              }),
          })
        : (0, s.jsxs)(M.A, {
              ref: w,
              className: t,
              profileModalScrollTarget: L.bk.RECENT_ACTIVITY,
              onAction: U,
              onClose: r,
              "aria-labelledby": c,
              children: [
                  n,
                  (0, s.jsx)(R.A, {
                      applicationId: i.extra.application_id,
                      questContent: _.u.USER_PROFILE_ACTIVITY,
                      children: (e) =>
                          (0, s.jsx)("div", {
                              className: z.rf,
                              ref: e,
                              children: (0, s.jsxs)("div", {
                                  className: z.Qs,
                                  children: [
                                      (0, s.jsx)(j.d, {
                                          image: A,
                                          size: j.w.SIZE_60,
                                          className: z.mM,
                                          onClick: (e) => {
                                              (e.stopPropagation(),
                                                  U({ action: "PRESS_IMAGE" }),
                                                  I(e),
                                                  x !== V.d.MODAL_V2 && r?.());
                                          },
                                      }),
                                      (0, s.jsxs)("div", {
                                          className: z.zH,
                                          children: [
                                              (0, s.jsx)(m.D, {
                                                  className: z.sd,
                                                  onClick: (e) => {
                                                      (e.stopPropagation(),
                                                          U({ action: "PRESS_TEXT" }),
                                                          I(e),
                                                          x !== V.d.MODAL_V2 && r?.());
                                                  },
                                                  children: (0, s.jsx)(k.Q, {
                                                      variant: "heading-xs/semibold",
                                                      text: u,
                                                      id: c,
                                                  }),
                                              }),
                                              (0, s.jsx)(N.mG, {
                                                  location: N.N5.USER_PROFILE,
                                                  className: z.jp,
                                                  children:
                                                      i.content_type === d.ContentInventoryEntryType.TOP_GAME
                                                          ? E.ac.map((e, a) =>
                                                                (0, s.jsx)(e, { entry: i }, `entry-${a}`),
                                                            )
                                                          : h.n.map((e, a) =>
                                                                (0, s.jsx)(e, { entry: i }, `entry-${a}`),
                                                            ),
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                          }),
                  }),
                  (0, s.jsx)(O.A, { applicationId: i.extra.application_id, onAction: U, onClose: r, activity: y }),
              ],
          });
}
function F(e) {
    let { user: a, entry: i, header: n, className: t, onClose: r } = e,
        c = (0, v.GV)(),
        { largeImage: o } = (0, p.nO)({ entry: i, trackingSource: "user_profile_watch_entry" }),
        { url: d } = i.extra,
        { analyticsLocations: x } = (0, l.Ay)(),
        _ = (0, P.A)({ display: "recent", user: a, entry: i, analyticsLocations: x }),
        u = (0, f.A)({ userId: a.id, onAction: _ });
    return (0, s.jsxs)(M.A, {
        ref: u,
        className: t,
        profileModalScrollTarget: L.bk.RECENT_ACTIVITY,
        onAction: _,
        onClose: r,
        "aria-labelledby": c,
        children: [
            n,
            (0, s.jsx)("div", {
                className: z.rf,
                children: (0, s.jsxs)("div", {
                    className: z.Qs,
                    children: [
                        null == d || "" === d
                            ? (0, s.jsx)(j.d, {
                                  aspectRatio: "crunchyroll",
                                  image: o,
                                  size: j.w.SIZE_60,
                                  className: z.Sl,
                              })
                            : (0, s.jsx)(j.d, {
                                  aspectRatio: "crunchyroll",
                                  image: o,
                                  size: j.w.SIZE_60,
                                  className: z.mM,
                                  onClick: (e) => {
                                      (e.stopPropagation(), _({ action: "PRESS_IMAGE" }), (0, A.C)(d));
                                  },
                              }),
                        (0, s.jsxs)("div", {
                            className: z.zH,
                            children: [
                                null == d || "" === d
                                    ? (0, s.jsxs)("div", {
                                          children: [
                                              (0, s.jsx)(k.Q, {
                                                  variant: "heading-xs/semibold",
                                                  text: i.extra.media_title,
                                                  id: c,
                                              }),
                                              (0, s.jsx)(k.A, {
                                                  variant: "body-xs/normal",
                                                  text: i.extra.media_subtitle,
                                              }),
                                          ],
                                      })
                                    : (0, s.jsxs)(m.D, {
                                          className: z.sd,
                                          onClick: (e) => {
                                              (e.stopPropagation(), _({ action: "PRESS_TEXT" }), (0, A.C)(d));
                                          },
                                          children: [
                                              (0, s.jsx)(k.Q, {
                                                  variant: "heading-xs/semibold",
                                                  text: i.extra.media_title,
                                                  id: c,
                                              }),
                                              (0, s.jsx)(k.A, {
                                                  variant: "body-xs/normal",
                                                  text: i.extra.media_subtitle,
                                              }),
                                          ],
                                      }),
                                (0, s.jsx)(N.mG, {
                                    location: N.N5.USER_PROFILE,
                                    className: z.jp,
                                    children: I.R.map((e, a) => (0, s.jsx)(e, { entry: i }, `entry-${a}`)),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function Q(e) {
    let { user: a, entry: i, header: n, className: t, onClose: r } = e,
        c = (0, v.GV)(),
        { largeImage: o } = (0, p.nO)({ entry: i, trackingSource: "user_profile_listened_session_entry" }),
        { analyticsLocations: d } = (0, l.Ay)(),
        _ = (0, P.A)({ display: "recent", user: a, entry: i, analyticsLocations: d }),
        m = (0, f.A)({ userId: a.id, onAction: _ }),
        u = i.extra.entries[0]?.media;
    if (null == u) return null;
    let h = u.media_type === x.M.PODCAST,
        E = h ? U.M0.EPISODE : U.M0.TRACK,
        I = h ? U.M0.SHOW : U.M0.ALBUM,
        S = u.artists?.[0],
        C = h ? u.parent_title : S?.name,
        T = h ? u.external_parent_id : S?.external_id,
        R = h ? U.M0.SHOW : U.M0.ARTIST,
        g = "" !== u.external_parent_id;
    return (0, s.jsxs)(M.A, {
        ref: m,
        className: t,
        profileModalScrollTarget: L.bk.RECENT_ACTIVITY,
        onAction: _,
        onClose: r,
        "aria-labelledby": c,
        children: [
            n,
            (0, s.jsx)("div", {
                className: z.rf,
                children: (0, s.jsxs)("div", {
                    className: z.Qs,
                    children: [
                        (0, s.jsx)(j.d, {
                            image: o,
                            size: j.w.SIZE_60,
                            className: g ? z.mM : void 0,
                            onClick: g
                                ? (e) => {
                                      (e.stopPropagation(),
                                          _({ action: "OPEN_SPOTIFY_ALBUM" }),
                                          (0, A.n)(I, u.external_parent_id));
                                  }
                                : void 0,
                        }),
                        (0, s.jsxs)("div", {
                            className: z.zH,
                            children: [
                                (0, s.jsxs)("div", {
                                    children: [
                                        (0, s.jsx)(k.Q, {
                                            variant: "heading-xs/semibold",
                                            text: u.title,
                                            onClick: () => {
                                                (_({ action: "OPEN_SPOTIFY_TRACK" }), (0, A.n)(E, u.external_id));
                                            },
                                            id: c,
                                        }),
                                        (0, s.jsx)(k.A, {
                                            variant: "body-xs/normal",
                                            text: C,
                                            onClick:
                                                null != T && "" !== T
                                                    ? () => {
                                                          (_({
                                                              action: h ? "OPEN_SPOTIFY_ALBUM" : "OPEN_SPOTIFY_ARTIST",
                                                          }),
                                                              (0, A.n)(R, T));
                                                      }
                                                    : void 0,
                                        }),
                                    ],
                                }),
                                (0, s.jsx)(N.mG, {
                                    location: N.N5.USER_PROFILE,
                                    className: z.jp,
                                    children: y.hh.map((e, a) => (0, s.jsx)(e, { entry: i }, `entry-${a}`)),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function Y(e) {
    let { user: a, entry: i, header: n, className: t, onClose: r } = e,
        c = (0, v.GV)(),
        { largeImage: o } = (0, p.nO)({
            entry: i,
            showCoverImage: !1,
            trackingSource: "user_profile_launched_activity_entry",
        }),
        { analyticsLocations: d } = (0, l.Ay)(),
        x = (0, P.A)({ display: "recent", user: a, entry: i, analyticsLocations: d }),
        m = (0, f.A)({ userId: a.id, onAction: x }),
        A = (0, G.A)({ applicationId: i.extra.application_id, onClose: r });
    return (0, s.jsxs)(M.A, {
        ref: m,
        className: t,
        profileModalScrollTarget: L.bk.RECENT_ACTIVITY,
        onAction: x,
        onClose: r,
        "aria-labelledby": c,
        children: [
            n,
            (0, s.jsx)(R.A, {
                applicationId: i.extra.application_id,
                questContent: _.u.USER_PROFILE_ACTIVITY,
                children: (e) =>
                    (0, s.jsx)("div", {
                        className: z.rf,
                        ref: e,
                        children: (0, s.jsxs)("div", {
                            className: z.Qs,
                            children: [
                                (0, s.jsx)(j.d, {
                                    image: o,
                                    size: j.w.SIZE_60,
                                    className: z.mM,
                                    onClick: (e) => {
                                        (e.stopPropagation(), x({ action: "PRESS_IMAGE" }), A());
                                    },
                                }),
                                (0, s.jsxs)("div", {
                                    className: z.zH,
                                    children: [
                                        (0, s.jsx)("div", {
                                            children: (0, s.jsx)(k.Q, {
                                                variant: "heading-xs/semibold",
                                                text: i.extra.activity_name,
                                                onClick: () => {
                                                    (x({ action: "PRESS_TEXT" }), A());
                                                },
                                                id: c,
                                            }),
                                        }),
                                        (0, s.jsx)(N.mG, {
                                            location: N.N5.USER_PROFILE,
                                            className: z.jp,
                                            children: u.$.map((e, a) => (0, s.jsx)(e, { entry: i }, `entry-${a}`)),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    }),
            }),
        ],
    });
}
function D(e) {
    let { entry: a, ...i } = e;
    return (0, t.zD)(a)
        ? (0, s.jsx)(w, { entry: a, ...i })
        : (0, t.Lf)(a)
          ? (0, s.jsx)(F, { entry: a, ...i })
          : (0, t.Tq)(a)
            ? (0, s.jsx)(Q, { entry: a, ...i })
            : (0, t.yl)(a)
              ? (0, s.jsx)(Y, { entry: a, ...i })
              : null;
}
var H = i(285909);
function $(e) {
    let { user: a, entry: i, className: c, onClose: o, hideContextMenu: d = !1, appContext: x } = e,
        { analyticsLocations: _ } = (0, l.Ay)(n.A.USER_PROFILE_RECENT_ACTIVITY_CARD);
    return (0, t.$R)(i)
        ? (0, s.jsx)(l.f5, {
              value: _,
              children: (0, s.jsx)(D, {
                  entry: i,
                  user: a,
                  className: c,
                  onClose: o,
                  header: (0, s.jsx)(r.A, {
                      contextMenu: d
                          ? null
                          : (0, s.jsx)(H.A, { display: "recent", entry: i, user: a, onClose: o, appContext: x }),
                  }),
              }),
          })
        : null;
}
