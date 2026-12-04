var s = r(477900),
    n = r(582128),
    i = r(503698),
    l = r.n(i),
    a = r(323889),
    u = r(621466),
    o = r(855986),
    c = r(939249),
    d = r(834730),
    m = r(885574),
    f = r(646514),
    T = r(736653),
    A = r(775602),
    _ = r(438457),
    I = r(144779),
    R = r(607470),
    C = r(287809),
    E = r(779106),
    g = r(760914),
    p = r(590202),
    x = r(971649),
    N = r(417404),
    h = r(557637),
    v = r(415441),
    y = r(734736),
    j = r(321538),
    L = r(139384),
    M = r(792996),
    S = r(632036);
r.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                {
                    className: r,
                    quest: i,
                    autoplay: w = !0,
                    useGameIcon: b = !1,
                    learnMoreStyle: Q = null,
                    learnMoreFontSize: W,
                    sourceQuestContent: V,
                    lazyLoad: k = !1,
                    fullWidth: q = !1,
                    size: D = "default",
                    style: U,
                    location: Y,
                } = e,
                G = (0, T.Ay)(),
                P = (0, x.wW)(),
                z = (0, o.bG)([A.Ay], () => A.Ay.useReducedMotion),
                B = (0, o.bG)([C.default], () => C.default.getCurrentUser()),
                H = (0, E.l)(i.config, Y),
                X = n.useMemo(
                    () =>
                        b
                            ? i.config.messages.gameTitle
                            : (0, N.ks)(i.config) && i.userStatus?.claimedAt != null
                              ? M.intl.formatToPlainString(M.t["nLXlh+"], {
                                    orbAmount: i.userStatus?.orbQuantityClaimed ?? (0, N._Z)(i.config) ?? 0,
                                })
                              : (0, N.mq)(i.config, B),
                    [i.config, i.userStatus?.claimedAt, i.userStatus?.orbQuantityClaimed, B, b],
                ),
                F = n.useMemo(
                    () => (b ? (0, g.tW)(i, g.fY.GAME_TILE, G) : (0, g.tW)(i, g.fY.REWARD, void 0, void 0, H)),
                    [i, H, G, b],
                ),
                K = n.useMemo(() => (0, g.tW)(i, g.fY.REWARD_IMAGE), [i]),
                Z = n.useCallback(
                    (t) => {
                        ((0, u.vq)(t.currentTarget, HTMLElement) && t.currentTarget.blur(),
                            (0, _.r)({
                                type: I.F.CLICK_INTERNAL,
                                adCreativeType: a.p.QUEST,
                                adCreativeId: i.id,
                                questContentCTA: p.Cy.REWARD_LEARN_MORE,
                                surfaceId: e.questContent,
                                sourceQuestContent: V,
                                impressionId: P(),
                                questContentPosition: e.questContentPosition,
                            }),
                            (0, j.mA)({ fromContent: e.questContent, questId: i.id }),
                            e.onClick?.(t));
                    },
                    [i.id, e, V, P],
                ),
                O = n.useRef(null),
                $ = n.useRef(w),
                J = (0, N.K9)(i.config);
            (n.useEffect(() => {
                if (null != O.current) {
                    if (!F.isAnimated || z) {
                        ((O.current.currentTime = 0), O.current.pause());
                        return;
                    }
                    (w && !$.current
                        ? O.current.play()
                        : !w && $.current && ((O.current.currentTime = 0), O.current.pause()),
                        ($.current = w));
                }
            }, [w, F, z]),
                (0, L.A)(O));
            let ee = (0, s.jsx)(h._M, {
                id: "QuestRewardTile_rewardTileStatic",
                children: (t) =>
                    (0, s.jsx)("img", {
                        ref: t,
                        alt: X,
                        className: l()(S.eB, S.Qz, { [S.Gt]: b, [S.Ij]: b && q }),
                        src: F.url,
                        onLoad: e.onLoadComplete,
                    }),
            });
            if (b) return ee;
            if (J)
                t = (0, s.jsx)(h._M, {
                    id: "QuestRewardTile_rewardTileNitro",
                    children: (e) => (0, s.jsx)(y.A, { ref: e, className: S.eB }),
                });
            else if (k)
                t = (0, s.jsx)(v.N, {
                    showVideo: w,
                    imageAsset:
                        null != K
                            ? {
                                  asset: K,
                                  assetId: "QuestRewardTile_rewardTileStatic",
                                  className: S.XM,
                                  alt: M.intl.string(M.t.UMclVN),
                              }
                            : void 0,
                    videoAsset: { asset: F, assetId: "QuestRewardTile_rewardTileAnimated", className: l()(S.eB, S.WY) },
                    onLoadComplete: e.onLoadComplete,
                });
            else if (F.isAnimated) {
                let r = (0, g.WV)(F.url);
                t = (0, s.jsx)(h._M, {
                    id: "QuestRewardTile_rewardTileAnimated",
                    children: (t) =>
                        (0, s.jsxs)(s.Fragment, {
                            children: [
                                null != r &&
                                    (0, s.jsx)("img", { alt: M.intl.string(M.t.UMclVN), className: S.XM, src: r }),
                                (0, s.jsx)(R.A, {
                                    ref: (e) => {
                                        ((t.current = e), (O.current = e));
                                    },
                                    autoPlay: !z && w,
                                    loop: !0,
                                    muted: !0,
                                    playsInline: !0,
                                    className: l()(S.eB, S.WY),
                                    controls: !1,
                                    onProgress: e.onLoadComplete,
                                    children: (0, s.jsx)("source", { src: F.url, type: F.mimetype ?? void 0 }),
                                }),
                            ],
                        }),
                });
            } else t = ee;
            return null == Q
                ? (0, s.jsx)("div", {
                      className: l()(S.al, r, { [S.Ij]: q, [S.as]: "large" === D }),
                      style: U,
                      children: t,
                  })
                : (0, s.jsxs)(c.D, {
                      className: l()(S.a$, S.al, S.Yi, r, { [S.Ij]: q, [S.as]: "large" === D }),
                      onClick: Z,
                      style: U,
                      children: [
                          t,
                          "text" === Q &&
                              (0, s.jsx)(d.E, {
                                  color: "text-overlay-light",
                                  variant: "body-xs/normal",
                                  className: S.n_,
                                  style: { fontSize: W },
                                  children: M.intl.format(M.t.DYAleT, {}),
                              }),
                          "icon" === Q &&
                              (0, s.jsx)("div", {
                                  className: S.n_,
                                  children: (0, s.jsx)(m.CircleInformationIcon, {
                                      size: "xxs",
                                      color: f.A.colors.WHITE.css,
                                  }),
                              }),
                      ],
                  });
        },
    },
);
