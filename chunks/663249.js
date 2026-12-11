(n.d(t, { O: () => et, A: () => eo }), n(938796));
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(284009),
    d = n.n(o),
    c = n(570138),
    u = n(350835),
    _ = n(665260),
    E = n(3026),
    A = n(462887),
    f = n(534514),
    h = n(28863),
    I = n(707554),
    p = n(834730),
    m = n(866665),
    g = n(939249),
    T = n(320448),
    S = n(983851),
    N = n(492684),
    C = n(736653),
    O = n(573648),
    R = n(47167),
    y = n(235986),
    L = n(573435),
    b = n(769015),
    D = n(409626),
    v = n(692969),
    P = n(682163),
    M = n(804630),
    U = n(764359),
    w = n(763758),
    G = n(82149),
    x = n(190915),
    k = n(287743),
    F = n(994500),
    B = n(287809),
    V = n(913659),
    H = n(486020),
    j = n(821589),
    W = n(682261),
    Y = n(672979),
    K = n(90644),
    $ = n(61330),
    z = n(960076),
    X = n(855511),
    q = n(146587),
    Q = n(432166),
    Z = n(487887),
    J = n(652215),
    ee = n(408313),
    et =
        (((i = {}).ACTIVITY_FEED = "ActivityFeed"),
        (i.STREAM_PREVIEW = "StreamPreview"),
        (i.VOICE_CHANNEL = "VoiceChannel"),
        i);
let en = { StreamPreview: [108, 60], VoiceChannel: [108, 60], ActivityFeed: [900, 500] },
    ei = (0, N.A)(
        class extends a.PureComponent {
            render() {
                return (0, r.jsx)("div", { className: ee.timestamp, children: this.props.message });
            }
        },
    );
function er(e) {
    let { activity: t } = e,
        n = (0, C.Ay)(),
        i = (function (e) {
            let { activity: t } = e,
                n = null;
            return (
                (0, K.A)(t) && (n = J.fg2.SPOTIFY),
                null != t.platform &&
                    [c.y.PLAYSTATION_4, c.y.PLAYSTATION_5].includes(t.platform) &&
                    (n = J.fg2.PLAYSTATION),
                n
            );
        })({ activity: t });
    if (null == i) return null;
    let a = O.A.get(i);
    return (0, r.jsx)("img", {
        alt: "",
        src: (0, A.q)(n) ? a.icon.lightSVG : a.icon.darkSVG,
        className: ee.platformIcon,
    });
}
function ea(e) {
    let { provider: t } = e,
        n = (0, C.Ay)();
    return (0, r.jsx)("img", {
        alt: "",
        src: (0, A.q)(n) ? t.icon.lightSVG : t.icon.darkSVG,
        className: ee.headerPlatformIcon,
    });
}
class es extends a.PureComponent {
    static Types = et;
    get activity() {
        let { activity: e, activityGuild: t } = this.props;
        return null != t &&
            e?.type !== u.$.PLAYING &&
            e?.type !== u.$.WATCHING &&
            e?.type !== u.$.LISTENING &&
            e?.type !== u.$.HANG_STATUS
            ? { type: u.$.PLAYING, name: q.intl.string(q.t.eXan7B) }
            : e;
    }
    getTypeClass(e, t) {
        return (0, j.t)(ee, e, this.props.type, t);
    }
    isStreamerOnTypeActivityFeed() {
        return (0, z.A)(this.activity) && "ActivityFeed" === this.props.type;
    }
    renderHeader(e) {
        let t,
            { hideHeader: n, activityGuild: i, showChannelDetails: a, renderHeaderAccessory: s } = this.props,
            l = this.activity;
        if (n || null == l) return null;
        let { name: o } = l;
        switch (l.type) {
            case u.$.STREAMING:
                t = q.intl.formatToPlainString(q.t.Dzgz4u, {
                    platform: [J.fg2.TWITCH, J.fg2.YOUTUBE].includes(o.toLowerCase()) ? o : O.A.get(J.fg2.TWITCH).name,
                });
                break;
            case u.$.LISTENING:
                t = q.intl.formatToPlainString(q.t["5sYPnr"], { name: o });
                break;
            case u.$.WATCHING:
                t = q.intl.formatToPlainString(q.t.Ge29Zy, { name: o });
                break;
            case u.$.PLAYING:
                t = (function (e) {
                    let t = (0, X.A)(e) ?? "";
                    switch (t) {
                        case c.y.PLAYSTATION_4:
                        case c.y.PLAYSTATION_5:
                            return q.intl.formatToPlainString(q.t.A17aM8, { platform: t.toUpperCase() });
                        case c.y.XBOX:
                        case c.y.SAMSUNG:
                            return q.intl.formatToPlainString(q.t.A17aM8, { platform: O.A.get(t).name });
                        default:
                            return q.intl.string(q.t["2TbM/G"]);
                    }
                })(l);
                break;
            case u.$.COMPETING:
                t = q.intl.formatToPlainString(q.t.SQCo6D, { name: o });
        }
        let d = (0, k.A)(l.session_id);
        if (null != d) {
            let e = (0, x.A)(d, l);
            switch (l.type) {
                case u.$.PLAYING:
                    t = q.intl.formatToPlainString(q.t.A17aM8, { platform: e });
                    break;
                case u.$.WATCHING:
                    t = q.intl.formatToPlainString(q.t.ENbTKQ, { platform: e });
                    break;
                case u.$.LISTENING:
                    t = q.intl.formatToPlainString(q.t.EcHzWI, { platform: e });
                    break;
                case u.$.COMPETING:
                    t = q.intl.formatToPlainString(q.t.ikpHeS, { platform: e });
                    break;
                case u.$.STREAMING:
                    t = q.intl.formatToPlainString(q.t.Dzgz4u, { platform: e });
            }
        }
        return (
            null != i &&
                (t = (0, _.Lt)(l?.flags ?? 0, J.jUm.EMBEDDED)
                    ? l.type === u.$.WATCHING
                        ? q.intl.formatToPlainString(q.t["M/L8ot"], { guildName: i.name })
                        : q.intl.formatToPlainString(q.t["4chKQu"], { guildName: i.name })
                    : q.intl.formatToPlainString(q.t.sddlGK, { server: i.name })),
            (0, r.jsxs)("div", {
                className: ee.headerContainer,
                children: [
                    (0, r.jsxs)(f.D, {
                        className: e ? ee.headerTextEmptyBody : ee.headerTextNormal,
                        variant: a ? "body-xs/semibold" : "body-sm/medium",
                        children: [
                            (0, r.jsx)(E.A, { children: t }),
                            null != d && null == i && (0, r.jsx)(ea, { provider: d }),
                        ],
                    }),
                    s?.(),
                ],
            })
        );
    }
    renderXboxImage() {
        return (0, r.jsx)("div", {
            className: ee.assets,
            children: (0, r.jsx)("img", {
                alt: "",
                src: O.A.get(J.fg2.XBOX).icon.customPNG,
                className: l()(this.getTypeClass("assetsLargeImage", "Xbox")),
            }),
        });
    }
    renderImage(e) {
        let t,
            n,
            { type: i } = this.props,
            { assets: a, application_id: s } = e;
        if (null == a || (null == a.large_image && null == a.small_image)) return null;
        (0, z.A)(e) && (t = en[i]);
        let o = (0, K.A)(e),
            d =
                null != a.large_image
                    ? (0, r.jsx)("img", {
                          alt: a.large_text ?? "",
                          src: (0, V.uD)(s, a.large_image, t ?? [Z.iu.LARGE, Z.iu.LARGE]),
                          className: l()(
                              this.getTypeClass(
                                  "assetsLargeImage",
                                  this.isStreamerOnTypeActivityFeed() ? J.fg2.TWITCH : "",
                              ),
                              {
                                  [this.getTypeClass("assetsLargeMask") ?? ""]: null != a.small_image,
                                  [ee.assetsLargeImageSpotify]: o,
                              },
                          ),
                      })
                    : null;
        if (o) d = (0, r.jsx)(h.Anchor, { onClick: this.handleOpenSpotifyAlbum, children: d });
        else if ((0, G.Cy)(e)) {
            let t = (0, G.UW)(e);
            if (null == t) return null;
            d = (0, r.jsx)(L.Ay, {
                mask: L.Ay.Masks.SQUIRCLE,
                width: Z.iu.SMALL,
                height: Z.iu.SMALL,
                children: (0, r.jsx)("img", {
                    src: H.Ay.getGuildIconURL({ id: t.guildId, icon: a.small_image, size: Z.iu.SMALL }) ?? void 0,
                    className: ee.assetsLargeImageVoiceChannel,
                    alt: "",
                }),
            });
        }
        return (this.isStreamerOnTypeActivityFeed() &&
            null != e.url &&
            "" !== e.url &&
            (d = (0, r.jsxs)("div", {
                className: ee.twitchImageContainer,
                children: [
                    (0, r.jsxs)("div", {
                        className: ee.twitchImageOverlay,
                        children: [
                            (0, r.jsx)(I.H, { className: ee.streamName, children: e.name }),
                            (0, r.jsx)(p.E, {
                                variant: "body-xs/semibold",
                                color: "none",
                                className: ee.streamGame,
                                children: q.intl.format(q.t.gmCZRY, { game: e.details }),
                            }),
                        ],
                    }),
                    (0, r.jsx)(h.Anchor, { className: ee.twitchBackgroundImage, href: e.url, children: d }),
                ],
            })),
        (0, G.Cy)(e) ||
            null == a.small_image ||
            (n = (0, r.jsx)(m.m, {
                text: "" !== a.small_text ? a.small_text : null,
                position: "top",
                children: (0, r.jsx)("img", {
                    alt: a.small_text ?? "",
                    src: (0, V.uD)(s, a.small_image, [Z.iu.SMALL, Z.iu.SMALL]),
                    className: this.getTypeClass("assetsSmallImage", null == d ? "WithoutLargeImage" : void 0),
                }),
            })),
        null == d)
            ? (0, r.jsx)("div", { className: ee.assets, children: n })
            : (0, r.jsxs)("div", {
                  className: ee.assets,
                  children: [
                      (0, r.jsx)(m.m, {
                          text: null != a.large_text ? a.large_text : null,
                          position: "top",
                          children: d,
                      }),
                      n,
                  ],
              });
    }
    renderGameImage(e) {
        let { user: t, type: n, application: i, activityGuild: a } = this.props;
        return null != e.assets || (0, W.A)(e) || e.type !== u.$.PLAYING || "ActivityFeed" === n || t.bot
            ? null
            : null == i && null != a
              ? (0, r.jsx)("div", { className: l()(ee.gameIcon, ee.screenshareIcon) })
              : (0, r.jsx)(b.A, { className: ee.gameIcon, game: i });
    }
    renderName(e) {
        let { user: t, application: n, hideName: i } = this.props;
        if (i) return null;
        let { details: a, type: s } = e;
        if (s === u.$.CUSTOM_STATUS) return null;
        let o = (0, Y.A)(e),
            d = e.name,
            c = d;
        return (o && null != n
            ? (c = (0, r.jsx)("span", { className: ee.activityName, children: c }))
            : !o &&
              ((d = a),
              (c = a),
              (0, K.A)(e) && null != e.sync_id && null != a
                  ? (c = (0, r.jsx)(h.Anchor, {
                        className: ee.bodyLink,
                        onClick: this.handleOpenSpotifyTrack,
                        children: a,
                    }))
                  : (0, G.Cy)(e) && (c = e.name)),
        null == c)
            ? null
            : (0, r.jsx)(p.E, {
                  title: d,
                  variant: "body-sm/semibold",
                  className: l()((0, j.t)(ee, "name", t.bot ? "wrap" : "normal")),
                  children: c,
              });
    }
    renderDetails(e) {
        let t,
            { details: n, state: i } = e,
            a = n,
            s = n;
        if (e.type === u.$.CUSTOM_STATUS) a = i;
        else if (!(0, Y.A)(e))
            if (((a = i), (s = i), (0, K.A)(e) && null != i)) {
                let t = (t, n) =>
                    (0, r.jsx)(
                        w.A,
                        {
                            artists: i,
                            linkClassName: ee.bodyLink,
                            canOpen: null != e.sync_id,
                            onOpenSpotifyArtist: this.handleOpenSpotifyArtist,
                        },
                        n,
                    );
                a = q.intl.format(q.t.uU9le8, { artists: s, artistsHook: t });
            } else (0, G.Cy)(e) && (a = e.assets?.small_text);
        return null == a || "" === a
            ? null
            : ((0, z.A)(e) && (a = q.intl.formatToPlainString(q.t.gmCZRY, { game: a })), null != t)
              ? (0, r.jsx)(g.D, { onClick: t, title: s ?? void 0, className: ee.clickableDetails, children: a })
              : (0, r.jsx)("div", {
                    title: s ?? void 0,
                    className: (0, z.A)(e) || (0, K.A)(e) ? ee.detailsWrap : ee.details,
                    children: a,
                });
    }
    renderChannelDetails(e) {
        let { activityGuild: t, showChannelDetails: n, channel: i } = this.props;
        return n && null != t
            ? null == i
                ? (0, r.jsx)("div", {
                      className: (0, z.A)(e) || (0, K.A)(e) ? ee.detailsWrap : ee.details,
                      children: q.intl.format(q.t["hq/Qze"], { guildName: t.name }),
                  })
                : (0, r.jsxs)("div", {
                      className: l()((0, z.A)(e) || (0, K.A)(e) ? ee.detailsWrap : ee.details, ee.guildDetails),
                      children: [
                          (0, r.jsx)(P.Ay, { guild: t, size: P.Ay.Sizes.SMOL, className: ee.guildIcon }),
                          (0, r.jsx)(T.ChevronSmallRightIcon, { size: "xxs", color: "currentColor" }),
                          (0, r.jsxs)("div", {
                              className: ee.voiceChannelInfo,
                              children: [
                                  (0, r.jsx)(S.VoiceNormalIcon, { size: "xxs", color: "currentColor" }),
                                  (0, r.jsx)(p.E, {
                                      variant: "body-xs/normal",
                                      children: (0, R.m1)(i, B.default, F.A),
                                  }),
                              ],
                          }),
                      ],
                  })
            : null;
    }
    renderTimePlayed(e) {
        let { activityGuild: t } = this.props;
        if (!(0, Y.A)(e) || (0, K.A)(e)) return null;
        let { timestamps: n } = e;
        return null == n
            ? null
            : (0, W.A)(e)
              ? (0, r.jsx)(ei, { timestamps: n })
              : (0, r.jsx)(U.Ay, {
                    start: n.start,
                    location: U.Ay.Locations.USER_ACTIVITY,
                    className: ee.playTime,
                    isApplicationStreaming: null != t,
                });
    }
    renderTimeBar(e) {
        if (!(0, K.A)(e)) return null;
        let { timestamps: t } = e;
        if (null == t) return null;
        let { start: n, end: i } = t;
        return null == n || null == i
            ? null
            : (0, r.jsx)(Q.A, {
                  start: n,
                  end: i,
                  className: this.getTypeClass("timeBar"),
                  themed: "VoiceChannel" === this.props.type,
              });
    }
    renderState(e, t) {
        let n,
            { state: i, party: a, assets: s } = e,
            l = i,
            o = i;
        if (!(0, Y.A)(e) && ((l = s?.large_text), (o = s?.large_text), (0, K.A)(e) && null != l)) {
            let t = (t, n) =>
                null != e.sync_id && null != o
                    ? (0, r.jsx)(
                          h.Anchor,
                          { className: ee.bodyLink, onClick: this.handleOpenSpotifyAlbum, children: o },
                          n,
                      )
                    : o;
            l = q.intl.format(q.t.vOLBEy, { album: o, albumHook: t });
        }
        return (null != l && "" !== l && e.type !== u.$.CUSTOM_STATUS) || (0, G.Cy)(e)
            ? (a?.size == null && [Z.I4].includes(e.application_id ?? "")
                  ? (n = q.intl.formatToPlainString(q.t["u//9By"], { count: "0", max: t?.getMaxParticipants() ?? 0 }))
                  : (0, G.Cy)(e) && a?.size != null
                    ? (n = q.intl.formatToPlainString(q.t["JC/3xw"], {
                          numSpeakers: a.size[0],
                          numListeners: a.size[1] - a.size[0],
                      }))
                    : a?.size != null &&
                      a.size.length >= 2 &&
                      (n =
                          0 === a.size[1]
                              ? q.intl.formatToPlainString(q.t.IM4J4e, { count: a.size[0] })
                              : q.intl.formatToPlainString(q.t["u//9By"], { count: a.size[0], max: a.size[1] })),
              (0, r.jsxs)("div", {
                  className: ee.state,
                  children: [
                      (0, r.jsx)("span", { title: o, children: l }),
                      null != n ? (0, r.jsxs)("span", { children: [" ", n] }) : null,
                  ],
              }))
            : null;
    }
    render() {
        let e,
            {
                type: t,
                renderActions: n,
                className: i,
                application: a,
                onClose: s,
                onOpenGameProfileModal: o,
            } = this.props,
            d = this.activity;
        if (null == d || d.type === u.$.CUSTOM_STATUS) return null;
        let c = "ActivityFeed" === t,
            _ = "StreamPreview" === t,
            E = !1;
        if ((0, $.A)(d)) ((e = this.renderXboxImage()), (E = !0));
        else {
            let t = (0, M.Gf)(this.props.user.id, d ?? void 0);
            (t.isSpotify || (e = (0, r.jsx)(M.Tf, { resolvedActivity: t })),
                null == e && (E = null != (e = this.renderGameImage(d))));
        }
        let A = this.renderName(d),
            f = this.renderDetails(d),
            h = this.renderState(d, a),
            I = this.renderTimePlayed(d),
            p = this.renderChannelDetails(d),
            m = null != n ? n() : null,
            T = this.renderTimeBar(d),
            S = ![e, A, f, h, I, T, m].some((e) => null != e);
        return (0, r.jsxs)("div", {
            className: l()(this.getTypeClass("activity"), i),
            children: [
                this.renderHeader(S),
                (0, r.jsx)("div", {
                    className: E ? ee.bodyAlignCenter : ee.bodyNormal,
                    children: (0, r.jsxs)("div", {
                        className: ee.activityDetails,
                        children: [
                            e,
                            this.isStreamerOnTypeActivityFeed()
                                ? null
                                : (0, r.jsxs)(y.A.Child, {
                                      className: l()(
                                          (0, j.t)(
                                              ee,
                                              "content",
                                              E ? "GameImage" : null != e ? "Images" : "NoImages",
                                              t,
                                          ),
                                      ),
                                      children: [
                                          (0, r.jsxs)(g.D, {
                                              className: l()(null != o && ee.openGameProfile),
                                              onClick:
                                                  null != o
                                                      ? (e) => {
                                                            (o(e), s?.());
                                                        }
                                                      : void 0,
                                              children: [A, f, h, I],
                                          }),
                                          p,
                                          _ ? null : T,
                                          c ? m : null,
                                      ],
                                  }),
                        ],
                    }),
                }),
                _ ? m : null,
                (0, r.jsx)(er, { activity: d }),
            ],
        });
    }
    handleOpenSpotifyTrack = () => {
        let { activity: e, onOpenSpotifyTrack: t } = this.props;
        (d()(null != e, "Spotify activity was null"), t?.(e));
    };
    handleOpenSpotifyArtist = (e) => {
        let { activity: t, onOpenSpotifyArtist: n, user: i } = this.props;
        (d()(null != t, "Spotify activity was null"), n?.(t, i.id, e));
    };
    handleOpenSpotifyAlbum = () => {
        let { activity: e, onOpenSpotifyAlbum: t, user: n } = this.props;
        (d()(null != e, "Spotify activity was null"), t?.(e, n.id));
    };
}
function el(e) {
    let t = (0, v.A)({
        location: "UserActivity",
        applicationId: e.application?.id ?? e.activity?.application_id,
        source: D.GameProfileSources.UserProfile,
        sourceUserId: e.user.id,
        trackEntryPointImpression: !0,
    });
    return (0, r.jsx)(es, { ...e, onOpenGameProfileModal: t });
}
el.Types = et;
let eo = el;
