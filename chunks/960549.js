t.d(l, { A: () => $ });
var e = t(477900),
    n = t(582128),
    s = t(350835),
    a = t(855986),
    o = t(765379),
    d = t(90644),
    r = t(587895),
    c = t(429913),
    u = t(734057),
    h = t(71393),
    A = t(977997),
    x = t(802880),
    g = t(503698),
    m = t.n(g),
    C = t(939249),
    j = t(793574),
    p = t(688810),
    N = t(325158),
    v = t(623671),
    _ = t(365185),
    f = t(915089),
    y = t(172710),
    I = t(92240),
    E = t(257367),
    b = t(770689),
    S = t(939496),
    O = t(282197),
    V = t(584904),
    T = t(351638),
    P = t(531648),
    w = t(753713),
    D = t(866665),
    L = t(835723),
    M = t(55730),
    G = t(353411),
    U = t(879945),
    k = t(993401),
    F = t(652215),
    R = t(996988),
    B = t(146587),
    H = t(260155);
function z(i) {
    let { user: l, activity: t, onAction: n } = i,
        { themeType: s } = (0, S.E)(),
        a = (0, G._B)(t, l),
        o = (0, G.J$)(t, l);
    if (!(0, d.A)(t) || (!(0, M.A)(t, F.jUm.PLAY) && !(0, M.A)(t, F.jUm.SYNC))) return null;
    let r = (i) => {
            (i?.stopPropagation(), n?.({ action: "PRESS_PLAY_ON_SPOTIFY_BUTTON" }), a.onClick());
        },
        c = (i) => {
            (i.stopPropagation(), n?.({ action: "PRESS_LISTEN_ALONG_ON_SPOTIFY_BUTTON" }), o.onClick());
        };
    return s === R.d.MODAL_V2
        ? (0, e.jsxs)(e.Fragment, {
              children: [
                  (0, e.jsx)(D.m, {
                      text: o.tooltip,
                      children: (0, e.jsx)(k.FD, {
                          text: o.label ?? B.intl.string(B.t.eU3inB),
                          onClick: c,
                          disabled: o.disabled,
                          loading: o.loading,
                      }),
                  }),
                  (0, e.jsx)(D.m, {
                      text: a.tooltip,
                      children: (0, e.jsx)(k.FD, {
                          text: a.label ?? B.intl.string(B.t.rRffNz),
                          onClick: r,
                          disabled: a.disabled,
                          loading: a.loading,
                      }),
                  }),
              ],
          })
        : (0, e.jsxs)(e.Fragment, {
              children: [
                  (0, e.jsx)("div", {
                      className: H.FS,
                      children: (0, e.jsx)(D.m, {
                          text: a.tooltip,
                          children: (0, e.jsx)(k.FD, {
                              icon: () => (0, e.jsx)(U.A, {}),
                              text: a.label ?? B.intl.string(B.t.rRffNz),
                              onClick: r,
                              disabled: a.disabled,
                              loading: a.loading,
                              fullWidth: !0,
                          }),
                      }),
                  }),
                  (0, e.jsx)(k.q3, {
                      icon: L.UserPlayIcon,
                      tooltipText: o.tooltip ?? B.intl.string(B.t.eU3inB),
                      "aria-label": o.label ?? B.intl.string(B.t.eU3inB),
                      disabled: o.disabled,
                      loading: o.loading,
                      onClick: c,
                  }),
              ],
          });
}
var Q = t(285909);
function Y(i) {
    let l,
        { user: t, currentUser: s, activity: a, className: o, onClose: r } = i,
        c = (0, f.GV)(),
        u = (0, f.GV)(),
        { themeType: h } = (0, S.E)(),
        A = (0, _.A)({ activity: a, user: t }),
        x = (0, b.A)(a),
        g = null != x.text && "" !== x.text,
        { largeImage: D } = (0, N.XN)(a, void 0, "user_profile_spotify"),
        { analyticsLocations: L } = (0, p.Ay)(j.A.USER_PROFILE_LIVE_ACTIVITY_CARD),
        M = (0, I.A)({ display: "live", user: t, activity: a, entry: A, analyticsLocations: L }),
        G = (0, E.A)({ userId: t.id, onAction: M });
    if (!(0, d.A)(a)) return null;
    function U() {
        return t.id === s.id
            ? null
            : (0, e.jsx)("div", { className: H.o1, children: (0, e.jsx)(z, { user: t, activity: a, onAction: M }) });
    }
    return (0, e.jsx)(p.f5, {
        value: L,
        children: (0, e.jsxs)(V.A, {
            ref: G,
            className: m()(H.Nr, o),
            onAction: M,
            onClose: r,
            "aria-labelledby": g ? `${u} ${c}` : c,
            children: [
                (0, e.jsx)(T.A, {
                    textId: u,
                    ...x,
                    contextMenu: (0, e.jsx)(Q.A, { display: "live", user: t, activity: a, entry: A, onClose: r }),
                }),
                (0, e.jsx)("div", {
                    className: H.rf,
                    children: (0, e.jsxs)("div", {
                        className: H.Qs,
                        children: [
                            (0, e.jsx)(v.d, {
                                image: D,
                                size: h === R.d.MODAL_V2 ? v.w.SIZE_100 : v.w.SIZE_60,
                                className: H.mM,
                                onClick: (i) => {
                                    (i.stopPropagation(), M({ action: "OPEN_SPOTIFY_ALBUM" }), (0, y.QX)(a, t.id));
                                },
                            }),
                            (0, e.jsxs)("div", {
                                className: H.zH,
                                children: [
                                    (0, e.jsxs)("div", {
                                        children: [
                                            (0, e.jsx)(P.Q, {
                                                variant: "heading-xs/semibold",
                                                text: a.details,
                                                onClick: () => {
                                                    (M({ action: "OPEN_SPOTIFY_TRACK" }), (0, y.Mp)(a));
                                                },
                                                id: c,
                                            }),
                                            0 === (l = a.state?.split("; ") ?? []).length
                                                ? null
                                                : null == a.sync_id
                                                  ? (0, e.jsx)(P.A, { variant: "body-xs/normal", text: l.join(", ") })
                                                  : (0, e.jsx)(P.A, {
                                                        variant: "body-xs/normal",
                                                        text: l.map((i, s) =>
                                                            (0, e.jsxs)(
                                                                n.Fragment,
                                                                {
                                                                    children: [
                                                                        (0, e.jsx)(C.D, {
                                                                            className: m()(H.sd, H.mG),
                                                                            onClick: (i) => {
                                                                                (i.stopPropagation(),
                                                                                    M({
                                                                                        action: "OPEN_SPOTIFY_ARTIST",
                                                                                    }),
                                                                                    (0, y.mN)(a, t.id, s));
                                                                            },
                                                                            children: i,
                                                                        }),
                                                                        s < l.length - 1 ? ", " : "",
                                                                    ],
                                                                },
                                                                s,
                                                            ),
                                                        ),
                                                    }),
                                        ],
                                    }),
                                    (0, e.jsx)(O.A, { user: t, activity: a, className: H.jp }),
                                    (function () {
                                        let { timestamps: i } = a;
                                        if (null == i) return null;
                                        let { start: l, end: t } = i;
                                        return null == l || null == t ? null : (0, e.jsx)(w.A, { start: l, end: t });
                                    })(),
                                    h === R.d.MODAL_V2 && U(),
                                ],
                            }),
                        ],
                    }),
                }),
                h !== R.d.MODAL_V2 && U(),
            ],
        }),
    });
}
function $(i) {
    let { user: l, currentUser: t, activity: n, className: g, onClose: m } = i,
        { voiceGuild: C, voiceChannel: j } = (0, a.cf)([h.A, A.A, u.A], () => {
            let i = (0, o.A)(n);
            if (!i && n.type !== s.$.HANG_STATUS) return {};
            let t = i
                    ? A.A.getVoiceStateForSession(l.id, n?.session_id)?.channelId
                    : A.A.getVoiceStateForUser(l.id)?.channelId,
                e = u.A.getChannel(t);
            return { voiceGuild: h.A.getGuild(e?.getGuildId()), voiceChannel: e };
        });
    (0, c.h)(n?.application_id);
    let p = (0, a.bG)([r.A], () =>
        n?.application_id != null
            ? r.A.getApplication(n.application_id)
            : n?.name != null
              ? r.A.getApplicationByName(n.name)
              : null,
    );
    return n?.type === s.$.CUSTOM_STATUS || n?.type === s.$.HANG_STATUS
        ? null
        : (0, d.A)(n)
          ? (0, e.jsx)(Y, { user: l, currentUser: t, activity: n, className: g, onClose: m })
          : (0, e.jsx)(x.A, {
                user: l,
                currentUser: t,
                activity: n,
                application: p,
                voiceGuild: C,
                voiceChannel: j,
                className: g,
                onClose: m,
            });
}
