t(938796);
var i = t(477900),
    l = t(582128),
    s = t(115560),
    r = t(724002),
    a = t(287174),
    o = t(487899),
    c = t(855986),
    u = t(939249),
    d = t(305866),
    A = t(707554),
    h = t(140735),
    m = t(323384),
    g = t(834730),
    C = t(320448),
    x = t(793574),
    f = t(688810),
    p = t(735991),
    E = t(786115),
    I = t(975412),
    j = t(392054),
    v = t(503406),
    N = t(111042),
    _ = t(684249),
    T = t(267102),
    S = t(246356),
    b = t(111162),
    y = t(129230),
    O = t(991898),
    R = t(994428),
    D = t(855446),
    M = t(652215),
    P = t(146587),
    L = t(472489);
let G = a.K.APP_LAUNCHER_IN_VOICE_BANNER,
    k = `vc-activities-${(0, s.A)()}`;
function U(e) {
    let n,
        t,
        { channel: s, openInPopout: a, onClick: d } = e,
        { fetchState: A, voiceBannerCollection: h } =
            ((n = (0, c.bG)([b.default], () => b.default.onlyShowPreviewAppCollections) ? r.W.PREVIEW : r.W.ACTIVE),
            l.useEffect(() => {
                (0, v.An)({ surface: G, activeState: n });
            }, [n]),
            {
                fetchState: (0, c.bG)([N.A], () => N.A.getFetchState({ surface: G, activeState: n })),
                voiceBannerCollection: (0, c.bG)([N.A], () => N.A.getCollections({ surface: G, activeState: n }))[0],
            }),
        m = A === N.e.FETCHING,
        g = l.useMemo(() => {
            let e = h?.application_directory_collection_items[0];
            return null == e ? null : e.type === o.L.APPLICATION_BANNER ? e : null;
        }, [h?.application_directory_collection_items]),
        { trackItemImpressionRef: C } = (0, E.A)({
            applicationId: g?.application.id ?? "",
            applicationFlags: g?.application.flags,
            sectionName: "app_launcher_in_voice_banner",
            sectionPosition: g?.position,
            sectionOverallPosition: 0,
            promotionalLabel: null != g ? (0, p.Ii)(g.application) : void 0,
        });
    return null == g || null == h || m
        ? null
        : (null != g.id &&
              null != g.image_hash &&
              (t = (0, _.DH)({ itemId: g.id, hash: g.image_hash, containerWidth: 584 })),
          (0, i.jsxs)(u.D, {
              className: L.V8,
              innerRef: C,
              onClick: () => {
                  (d(),
                      (0, I.A)({
                          context: { type: "channel", channel: s },
                          openInPopout: a,
                          analyticsLocation: x.A.APP_LAUNCHER_IN_VOICE_BANNER,
                          initialState: { applicationId: g.application.id },
                      }));
              },
              children: [
                  (0, i.jsx)("img", { alt: g.description, src: t, className: L.W_ }),
                  (0, i.jsx)("div", { className: L.LV }),
              ],
          }));
}
t.d(
    n,
    {},
    {
        f: function (e) {
            var n;
            let {
                    channel: t,
                    isHovered: s,
                    closePopout: r,
                    onMouseEnter: a,
                    onMouseLeave: o,
                    onClick: c,
                    className: p,
                    ref: E,
                } = e,
                { id: v, guild_id: N } = t;
            (l.useEffect(() => {
                y.default.track(M.HAw.ACTIVITIES_CENTER_CONTROL_TRAY_BUTTON_HOVERED, { channel_id: v, guild_id: N });
            }, [v, N]),
                l.useEffect(() => {
                    s || r();
                }, [r, s]));
            let _ = (0, T.Us)(),
                { analyticsLocations: b, newestAnalyticsLocation: G } = (0, f.Ay)(x.A.ACTIVITIES_MINI_SHELF),
                V = _ === M.BRT.POPOUT,
                B = ((n = t.getGuildId()), (0, R.A)({ guildId: n }).slice(0, 5));
            l.useEffect(() => {
                let e = setTimeout(() => O.LK(), 1e3);
                return () => clearTimeout(e);
            }, []);
            let w = l.useCallback(() => {
                    ((0, I.A)({
                        context: null != t ? { type: "channel", channel: t } : { type: "contextless" },
                        openInPopout: V,
                        analyticsLocation: G,
                    }),
                        o(),
                        c());
                }, [t, G, c, o, V]),
                H = l.useCallback(
                    (e) => {
                        (a(),
                            y.default.track(M.HAw.ACTIVITIES_MINI_SHELF_HOVERED, {
                                channel_id: t.id,
                                guild_id: t.getGuildId(),
                            }));
                    },
                    [a, t],
                );
            return (0, i.jsx)(f.f5, {
                value: b,
                children: (0, i.jsx)(S.A, {
                    children: (0, i.jsxs)(d.l, {
                        ref: E,
                        "aria-labelledby": k,
                        className: p,
                        children: [
                            (0, i.jsx)(A.F, {
                                forceLevel: 2,
                                children: (0, i.jsx)(h.A, {
                                    children: (0, i.jsx)(A.H, { id: k, children: P.intl.string(P.t["2lnYtB"]) }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: L.kL,
                                onMouseEnter: H,
                                onMouseLeave: o,
                                children: [
                                    (0, i.jsxs)("div", {
                                        className: L.gn,
                                        children: [
                                            (0, i.jsxs)("div", {
                                                className: L.gH,
                                                children: [
                                                    (0, i.jsx)(m.AppsIcon, {
                                                        size: "md",
                                                        className: L.ch,
                                                        color: "var(--interactive-text-active)",
                                                    }),
                                                    (0, i.jsx)(g.E, {
                                                        variant: "body-sm/medium",
                                                        children: P.intl.string(P.t.f3Cz25),
                                                    }),
                                                ],
                                            }),
                                            (0, i.jsxs)(u.D, {
                                                className: L.hc,
                                                onClick: w,
                                                children: [
                                                    (0, i.jsx)(g.E, {
                                                        variant: "body-sm/medium",
                                                        children: P.intl.string(P.t["K8+z4S"]),
                                                    }),
                                                    (0, i.jsx)(C.ChevronSmallRightIcon, {
                                                        size: "custom",
                                                        width: 12,
                                                        height: 12,
                                                        color: "var(--interactive-text-active)",
                                                        className: L.O6,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, i.jsx)(U, {
                                        openInPopout: V,
                                        channel: t,
                                        onClick: () => {
                                            (c(), r());
                                        },
                                    }),
                                    (0, i.jsx)("div", {
                                        className: L.ht,
                                        children: B.map((e) =>
                                            (0, i.jsx)(
                                                D.C,
                                                {
                                                    context: { channel: t, type: "channel" },
                                                    activityItem: e,
                                                    onClick: () => {
                                                        (r(), c());
                                                    },
                                                    aspectRatio: D.C.AspectRatio.THIRTEEN_BY_ELEVEN,
                                                    animatedDivClass: L.KU,
                                                    commandOrigin: j.iw.MINI_SHELF,
                                                },
                                                e.application.id,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            });
        },
    },
);
