var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(575675),
    o = n(717421),
    c = n(866323),
    d = n(475743),
    u = n(216418),
    p = n(80051),
    h = n(46653),
    A = n(24898),
    m = n(203982),
    g = n(220144),
    x = n(175203),
    C = n(306852),
    f = n(947580),
    I = n(163432),
    N = n(652215),
    E = n(806931),
    y = n(804273),
    j = n(517689);
let T = 16 / 9;
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                {
                    onSelectParticipant: n,
                    onContextMenuParticipant: a,
                    onFullscreenParticipant: _,
                    participants: v,
                    filteredParticipants: S,
                    popoutType: P,
                    inCall: O,
                    channel: R,
                    selectedParticipant: L,
                    showParticipants: b = !0,
                    className: U,
                    width: M,
                    height: w,
                    layout: D,
                    idle: V,
                } = e,
                G = A.Ay.getVideoComponent(),
                k = h.default.getId(),
                [B, F] = l.useState(null),
                H = (0, d.Ay)(B),
                [z, W] = l.useState(!0),
                [Y, X] = l.useState(!1),
                K = L.type === E.lp.ACTIVITY,
                q = (0, u.A)(K ? L.applicationId : void 0),
                Z = !K && null != L.streamId,
                Q = w <= 384,
                J = b && !Q,
                $ = (0, d.Ay)(J),
                ee = D === N.DUB.MINIMUM || D === N.DUB.NORMAL,
                et = !Q && (!ee || K),
                en = (0, g.A)(et, 100),
                ei = ((0, d.Ay)(L.id) ?? L.id) !== L.id,
                el = 0;
            ((K || J) && (el += 72), K && !J && (et ? (el += 48) : (el += 8)), J && (el += 68));
            let ea = l.useMemo(
                    () =>
                        K && q
                            ? M / (w - 2 * el)
                            : Z && null != B && B.width > 0 && B.height > 0
                              ? B.width / B.height
                              : T,
                    [Z, B, K, M, w, el, q],
                ),
                es = w - 2 * el,
                er = K && q ? M : es * ea,
                eo = Math.floor(Math.min(M, er) / ea),
                ec = w > M / ea + 72 + 120 + 8;
            t = J || K ? (J ? -16 : -8) : 40 + Math.max(0, 72 - (w - eo) / 2);
            let ed = Math.max(0, 72 - (w - eo) / 2);
            l.useEffect(() => {
                let e = setTimeout(() => {
                    W(!1);
                }, 250);
                return () => {
                    clearTimeout(e);
                };
            }, []);
            let eu = z || null == H,
                ep = eu ? "animate-never" : "animate-always",
                eh = (0, o.z)(
                    {
                        value: +!!J,
                        delay: ec || !J ? 0 : 100,
                        config: { ...r.config.stiff, clamp: !0 },
                        onStart: () => X(!0),
                        onChange: () => m._.dispatch(N.jej.REMEASURE_TARGET),
                        onRest: () => {
                            (X(!1), m._.dispatch(N.jej.REMEASURE_TARGET));
                        },
                    },
                    ep,
                ),
                eA = (0, o.z)({ value: +!!J, config: { ...r.config.stiff, clamp: !0 } }, ep),
                em = (0, o.z)(
                    { value: er, config: { ...r.config.stiff, clamp: !0 } },
                    ($ === J && eA.value.idle && !en) || ei || eu ? "animate-never" : "animate-always",
                ),
                eg = (0, o.z)({ value: t, config: { ...r.config.stiff, clamp: !0 } }, ep),
                ex = (0, c.p)(
                    L,
                    {
                        keys: (e) => e?.id,
                        config: { ...r.config.stiff, clamp: !0 },
                        initial: null,
                        from: { opacity: 0 },
                        enter: { opacity: 1 },
                        leave: { opacity: 0 },
                    },
                    ep,
                ),
                eC = l.useCallback((e) => {
                    (F(e), W(!1));
                }, []),
                ef = J ? [] : (0, f.Cf)(v, L, k),
                { visibleParticipants: eI, participantTileWidth: eN } = (0, I.i)(M, S);
            return (0, i.jsxs)("div", {
                className: s()(j.zr, y.tR, U),
                children: [
                    (0, i.jsxs)("div", {
                        className: j.QX,
                        style: { opacity: Z && z ? 0 : 1 },
                        children: [
                            (0, i.jsxs)(r.animated.div, {
                                className: j.pc,
                                style: { top: eA.value.to((e) => -(120 * e) / 2) },
                                children: [
                                    (0, i.jsx)(r.animated.div, {
                                        style: { width: em.value },
                                        className: j.tN,
                                        children: (0, i.jsx)("div", {
                                            className: y.xS,
                                            style: { aspectRatio: ea },
                                            children: ex((e, t, l) => {
                                                let { key: s } = l;
                                                return null != t
                                                    ? (0, i.jsx)(
                                                          r.animated.div,
                                                          {
                                                              className: y.qX,
                                                              style: e,
                                                              children: (0, i.jsx)(x.Ay, {
                                                                  focused: !0,
                                                                  noBorder: er >= M || es >= w,
                                                                  channel: R,
                                                                  className: y.JS,
                                                                  videoComponent: G,
                                                                  width: M,
                                                                  participant: t,
                                                                  onClick: n,
                                                                  onDoubleClick: _,
                                                                  onContextMenu: a,
                                                                  onVideoResize: eC,
                                                                  inCall: O,
                                                                  popoutType: P,
                                                                  controlsBottom: ed,
                                                              }),
                                                          },
                                                          s,
                                                      )
                                                    : null;
                                            }),
                                        }),
                                    }),
                                    et
                                        ? (0, i.jsx)(r.animated.div, {
                                              className: s()(j.$l, { [j.N7]: V }),
                                              style: { bottom: eg.value },
                                              children: (0, i.jsx)(p.A, {
                                                  channelId: R.id,
                                                  isParticipantsOpen: b,
                                                  isVertical: !0,
                                              }),
                                          })
                                        : null,
                                ],
                            }),
                            (0, i.jsx)(r.animated.div, {
                                className: j.Vx,
                                style: {
                                    translateY: eh.value.to((e) => (120 * e) / 2),
                                    opacity: eh.value,
                                    visibility: eh.value.to((e) => (0 === e ? "hidden" : "visible")),
                                },
                                children: (0, i.jsx)(I.A, {
                                    channel: R,
                                    onClick: n,
                                    onContextMenu: a,
                                    onDoubleClick: _,
                                    participants: eI,
                                    participantTileWidth: eN,
                                    selectedParticipantId: L.id,
                                    inCall: O,
                                    popoutType: P,
                                    paused: Y || !b,
                                }),
                            }),
                        ],
                    }),
                    ef.length > 0
                        ? (0, i.jsx)(C.A, {
                              onContextMenuParticipant: a,
                              width: M,
                              height: w,
                              channel: R,
                              participants: ef,
                              onSelectParticipant: n,
                          })
                        : null,
                ],
            });
        },
    },
);
