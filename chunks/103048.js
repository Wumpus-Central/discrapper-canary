n.d(t, { sX: () => ea, mG: () => es, G7: () => ei, iP: () => er, MV: () => en });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(404598),
    o = n(855986),
    d = n(3026),
    u = n(305866),
    c = n(834730),
    _ = n(939249),
    E = n(534514),
    f = n(43990),
    A = n(847374),
    h = n(866665),
    I = n(778858),
    p = n(565645),
    m = n(793574),
    g = n(688810),
    T = n(139286),
    S = n(235986),
    N = n(573435),
    C = n(836039),
    O = n(490035),
    R = n(433716),
    y = n(164636),
    L = n(71393),
    b = n(121681),
    D = n(770335),
    v = n(624793),
    P = n(652215),
    M = n(731383),
    U = n(682163),
    w = n(714991),
    G = n(492494),
    x = n(384684),
    k = n(985242),
    F = n(87719),
    B = n(465794),
    V = n(976860),
    H = n(309010),
    j = n(967198),
    W = n(287809),
    Y = n(129230),
    K = n(486020),
    $ = n(449054),
    z = n(927578),
    X = n(450707),
    q = n(773669),
    Q = n(146587),
    J = n(188645),
    Z = n(746080),
    ee = n(682901),
    et = n(844749);
function en(e) {
    var t, n;
    let r,
        a,
        { node: s } = e;
    (0, M.i)({ emojiId: s.emojiId, currentGuildId: j.A.getGuildId() });
    let l =
            ((n = t = s.name),
            (r = (0, o.bG)([q.default], () => q.default.locale.startsWith("en-"))),
            (a = ":pizza:" === n && r ? Q.intl.formatToPlainString(Q.t["1knDPI"], { emojiName: n }) : n),
            ":pizza:" === t ? a : t),
        d = l !== s.name;
    return (0, i.jsx)(u.l, {
        children: (0, i.jsx)(J.Uq, {
            className: et.Os,
            children: (0, i.jsxs)(S.A, {
                className: et.gH,
                children: [
                    (0, i.jsx)(p.A, { emojiName: s.name, className: et.P$, src: s.src, animated: !1, size: "jumbo" }),
                    (0, i.jsxs)(S.A, {
                        direction: S.A.Direction.VERTICAL,
                        justify: S.A.Justify.CENTER,
                        className: et.bM,
                        children: [
                            (0, i.jsx)(c.E, {
                                className: et.cC,
                                variant: "body-md/semibold",
                                children: d ? (0, i.jsx)("div", { className: et.Gl, children: l }) : l,
                            }),
                            (0, i.jsx)(c.E, {
                                variant: "body-sm/normal",
                                className: et.t,
                                children: Q.intl.string(Q.t.sXdH8c),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
let ei = (e) => {
    let t,
        {
            expressionSourceGuild: n,
            hasJoinedExpressionSourceGuild: r,
            isDisplayingJoinGuildButtonInPopout: a,
            closePopout: l,
        } = e,
        { id: o, icon: u, name: f } = n,
        A = K.Ay.getGuildIconURL({ id: o, icon: u, size: 32, canAnimate: !0 }),
        h = (r = r ?? !0) || n.isDiscoverable();
    function I() {
        n.isDiscoverable() ? (l(), (0, $.Z2)(o, {})) : r && (l(), (0, V.pX)(P.BVt.CHANNEL(o, H.Ay.getChannelId(o))));
    }
    let p = n.isDiscoverable() && null != n.presenceCount;
    return (0, i.jsxs)(S.A, {
        align: S.A.Align.CENTER,
        children: [
            (0, i.jsx)(N.Ay, {
                mask: N.Ay.Masks.SQUIRCLE,
                width: 32,
                height: 32,
                className: et.__invalid_guildIconContainer,
                children:
                    null != A && h
                        ? (0, i.jsxs)(_.D, {
                              "aria-label": f,
                              onClick: I,
                              children: [(0, i.jsx)("img", { src: A, alt: "", className: et.$f }), " :"],
                          })
                        : (0, i.jsx)(U.Ay, { size: U.Ay.Sizes.SMALL, className: et.oi, guild: n }),
            }),
            (0, i.jsxs)(S.A, {
                direction: S.A.Direction.VERTICAL,
                className: s()(et.__invalid_guildInformation, et.bM),
                children: [
                    (0, i.jsxs)(S.A, {
                        align: S.A.Align.CENTER,
                        children: [
                            (0, i.jsx)(w.A, { guild: n, className: et.n2 }),
                            h
                                ? (0, i.jsx)(_.D, {
                                      onClick: I,
                                      className: et.bM,
                                      children: (0, i.jsx)(E.D, {
                                          className: et.J5,
                                          variant: "heading-sm/semibold",
                                          children: (0, i.jsx)(d.A, { children: f }),
                                      }),
                                  })
                                : (0, i.jsx)(E.D, {
                                      variant: "heading-sm/semibold",
                                      children: (0, i.jsx)(d.A, { children: f }),
                                  }),
                        ],
                    }),
                    (0, i.jsx)(S.A, {
                        align: S.A.Align.CENTER,
                        children: p
                            ? ((t = !a && !r),
                              (0, i.jsxs)(i.Fragment, {
                                  children: [
                                      (0, i.jsx)(c.E, {
                                          variant: "body-xs/normal",
                                          color: "text-default",
                                          children: Q.intl.format(Q.t["LC+S+m"], { membersOnline: n.presenceCount }),
                                      }),
                                      (0, i.jsx)("div", { className: et.zk }),
                                      t
                                          ? (0, i.jsx)(_.D, {
                                                className: et.Ki,
                                                onClick: I,
                                                children: (0, i.jsx)(c.E, {
                                                    variant: "body-xs/normal",
                                                    color: "text-link",
                                                    children: Q.intl.string(Q.t.riu2R5),
                                                }),
                                            })
                                          : (0, i.jsx)(c.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: Q.intl.string(Q.t.inyJqO),
                                            }),
                                  ],
                              }))
                            : (0, i.jsx)(c.E, {
                                  variant: "body-xs/normal",
                                  color: "text-default",
                                  children: Q.intl.string(Q.t.H29mx4),
                              }),
                    }),
                ],
            }),
        ],
    });
};
function er(e) {
    let { node: t, closePopout: n, refreshPositionKey: a, nonce: s } = e,
        {
            expressionSourceGuild: l,
            expressionSourceApplication: o,
            expressionSourcePack: d,
            sourceType: c,
            joinedEmojiSourceGuildRecord: _,
            emoji: E,
            isFetching: f,
        } = (function (e) {
            let { emojiId: t, refreshPositionKey: n, skipKnownGuildEmojiFetch: i = !1 } = e,
                { joinedEmojiSourceGuildRecord: a, emoji: s } = (0, y.cf)([b.Ay, L.A], () => {
                    var e, n;
                    let i;
                    return (
                        (e = b.Ay),
                        (n = L.A),
                        (i = null != t ? e.getCustomEmojiById(t) : null),
                        i?.type === D.i.GUILD
                            ? { emoji: i, joinedEmojiSourceGuildRecord: n.getGuild(i?.guildId) }
                            : { emoji: null, joinedEmojiSourceGuildRecord: null }
                    );
                }),
                l = null != a,
                o = null != a && a.features.has(P.GuildFeatures.DISCOVERABLE),
                d = null != t && !(i && null != s) && (!l || o),
                [u, c] = r.useState(d),
                [_, E] = r.useState(null),
                f = null != a ? v.GO.createFromGuildRecord(a) : null,
                [A, h] = r.useState(f),
                [I, p] = r.useState(null),
                [m, g] = r.useState(null),
                T = r.useRef(n);
            return (
                r.useEffect(() => {
                    T.current = n;
                }),
                r.useEffect(() => {
                    (T.current?.(), d)
                        ? (async function () {
                              let e = null != t ? await (0, v.g_)(t) : null;
                              if (null != e)
                                  switch ((E(e.type), e.type)) {
                                      case v.rV.APPLICATION:
                                          p(e.application);
                                          break;
                                      case v.rV.GUILD:
                                          h(e.guild);
                                          break;
                                      case v.rV.PACK:
                                          g(e.pack);
                                  }
                              (c(!1), T.current?.());
                          })()
                        : T.current?.();
                }, [t, d]),
                {
                    expressionSourceGuild: A,
                    expressionSourceApplication: I,
                    expressionSourcePack: m,
                    sourceType: _,
                    joinedEmojiSourceGuildRecord: a,
                    hasJoinedEmojiSourceGuild: l,
                    emoji: s,
                    isFetching: u,
                }
            );
        })({ emojiId: t.emojiId, refreshPositionKey: a });
    return f
        ? (0, i.jsx)(J.Y0, {})
        : (0, i.jsx)(u.l, {
              "aria-label": t.name,
              children: (0, i.jsx)(ea, {
                  node: t,
                  sourceType: c,
                  expressionSourceApplication: o,
                  expressionSourcePack: d,
                  guildEmoji: E ?? void 0,
                  expressionSourceGuild: l,
                  joinedEmojiSourceGuildRecord: _,
                  closePopout: n,
                  onToggleShowMoreEmojis: a,
                  demoMode: !1,
                  nonce: s,
              }),
          });
}
function ea(e) {
    let t,
        n,
        {
            node: a,
            sourceType: d,
            expressionSourceApplication: u,
            expressionSourcePack: E,
            expressionSourceGuild: h,
            joinedEmojiSourceGuildRecord: N,
            closePopout: y,
            onToggleShowMoreEmojis: L,
            guildEmoji: b,
            demoMode: D = !1,
            nonce: U,
        } = e,
        w = (0, o.bG)([W.default], () => W.default.getCurrentUser()),
        V = (0, O.H)("message_emoji_details"),
        H = (0, o.bG)([j.A], () => j.A.getGuildId()),
        K = z.Ay.isPremium(w),
        $ = null != H && (H === h?.id || H === N?.id),
        q = null != N,
        en = h?.isDiscoverable() ?? !1;
    D && ((K = !0), (en = !0), (q = !1), ($ = !1));
    let er = {
            page: null != (0, o.bG)([j.A], () => j.A.getGuildId()) ? P.liQ.GUILD_CHANNEL : P.liQ.DM_CHANNEL,
            section: P.JJy.EMOJI_UPSELL_POPOUT,
        },
        {
            isRoleSubscriptionEmoji: ea,
            isUnusableRoleSubscriptionEmoji: el,
            userIsRoleSubscriber: eo,
        } = r.useMemo(
            () =>
                null == b
                    ? { isRoleSubscriptionEmoji: !1, isUnusableRoleSubscriptionEmoji: !1, userIsRoleSubscriber: !1 }
                    : {
                          isRoleSubscriptionEmoji: G.kT(b),
                          isUnusableRoleSubscriptionEmoji: G.JN(b, H ?? void 0),
                          userIsRoleSubscriber: x.A.getUserSubscriptionRoles(b.guildId).size > 0,
                      },
            [b, H],
        ),
        ed = !!el && (0, C.tE)(b?.guildId),
        { analyticsLocations: eu } = (0, g.Ay)(m.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_TEXT_POPOVER_UPSELL);
    (0, T.A)(
        {
            type: l.ImpressionTypes.MODAL,
            name: l.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
            properties: { location_stack: eu, emoji_guild_id: b?.guildId ?? null, emoji_id: b?.id ?? null },
        },
        { disableTrack: !ea },
    );
    let ec = j.A.getGuildId(),
        e_ = (0, X.O)({
            sourceType: d,
            expressionSourceApplication: u,
            isPremium: K,
            hasJoinedEmojiSourceGuild: q,
            isRoleSubscriptionEmoji: ea,
            isUnusableRoleSubscriptionEmoji: el,
            userIsRoleSubscriber: eo,
            emojiComesFromCurrentGuild: $,
            isDiscoverable: en,
            shouldHideRoleSubscriptionCTA: ed,
            onOpenPremiumSettings: () => {
                (y(),
                    Y.default.track(P.HAw.PREMIUM_PROMOTION_OPENED, {
                        location_page: er.page,
                        location_section: er.section,
                    }),
                    (0, F.e)());
            },
        }),
        eE = q && el && !ed && ((K && ea) || !K),
        ef = V && d === v.rV.PACK && null != E,
        eA = e_.emojiDescription,
        eh = (0, M.i)({
            emojiId: a.emojiId,
            currentGuildId: ec,
            popoutData: e_,
            emojiSourceGuildId: h?.id,
            nonce: U,
            demoMode: D,
        }),
        eI = e_.type === X.u.JOIN_GUILD,
        ep = e_.type === X.u.GET_PREMIUM,
        [em, eg] = r.useState(!1),
        eT = en || (q && !$) || null != h;
    return (0, i.jsxs)(J.Uq, {
        className: s()(et.Bm, et.Os, { [et.x1]: ef }),
        children: [
            (function () {
                async function e() {
                    if (D || null == h || q) return;
                    y();
                    let e = h.id;
                    try {
                        (await I.A.joinGuild(e), I.A.transitionToGuildSync(e));
                    } catch {}
                }
                let t = !q && en;
                return (0, i.jsxs)("div", {
                    className: et.gH,
                    children: [
                        (0, i.jsxs)(S.A, {
                            children: [
                                (0, i.jsx)(p.A, {
                                    className: et.P$,
                                    emojiId: a.emojiId,
                                    emojiName: a.name,
                                    animated: a.animated,
                                    size: "jumbo",
                                }),
                                (0, i.jsxs)(S.A, {
                                    direction: S.A.Direction.VERTICAL,
                                    justify: S.A.Justify.CENTER,
                                    className: et.bM,
                                    children: [
                                        (0, i.jsx)(c.E, {
                                            variant: "body-md/semibold",
                                            className: et.cC,
                                            children: a.name,
                                        }),
                                        !ef &&
                                            null != eA &&
                                            (0, i.jsx)(c.E, {
                                                variant: "body-sm/normal",
                                                className: et.t,
                                                children: eA,
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        ep
                            ? (0, i.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: et.lI,
                                  children: (0, i.jsx)(B.A, {
                                      subscriptionTier: ee.pe.TIER_2,
                                      size: "sm",
                                      fullWidth: !0,
                                      buttonTextOverride: e_.text,
                                      onSubscribeModalClose: (t) => (t ? e() : y()),
                                      postSuccessGuild: t ? (h ?? void 0) : void 0,
                                      premiumModalAnalyticsLocation: er,
                                  }),
                              })
                            : eI
                              ? (0, i.jsx)("div", {
                                    "data-button-hoisted-classname-wrapper": !0,
                                    className: et.lI,
                                    children: (0, i.jsx)(f.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: e_.text,
                                        fullWidth: !0,
                                        onClick: e,
                                    }),
                                })
                              : void 0,
                        eE &&
                            (0, i.jsx)(k.A, {
                                text: eo ? Q.intl.string(Q.t.yma8Vp) : Q.intl.string(Q.t.nN2DIo),
                                size: "sm",
                                fullWidth: !0,
                                onClick: function () {
                                    (y(),
                                        N?.id != null &&
                                            I.A.transitionToGuildSync(
                                                N.id,
                                                {
                                                    sourceLocationStack: [
                                                        m.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_TEXT_POPOVER_UPSELL,
                                                    ],
                                                },
                                                Z.VV.ROLE_SUBSCRIPTIONS,
                                            ));
                                },
                            }),
                    ],
                });
            })(),
            ef &&
                (0, i.jsx)(R.A, {
                    pack: E,
                    isNitroTier2: z.Ay.isPremium(w, ee.PremiumTypes.TIER_2),
                    surface: "message_emoji_popout",
                    onClose: y,
                }),
            eT &&
                ((n = null != h && !q && en && (h?.emojis?.length ?? 0) > 1),
                (0, i.jsxs)("div", {
                    className: et.tl,
                    children: [
                        (0, i.jsx)(c.E, {
                            className: et.YW,
                            variant: "body-sm/medium",
                            color: "text-subtle",
                            children: q ? Q.intl.string(Q.t.ohTzZH) : Q.intl.string(Q.t["eLfh+a"]),
                        }),
                        (0, i.jsx)(ei, {
                            expressionSourceGuild: h ?? v.GO.createFromGuildRecord(N),
                            hasJoinedExpressionSourceGuild: q,
                            isDisplayingJoinGuildButtonInPopout: eI,
                            closePopout: y,
                        }),
                        n &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    ((t = Q.intl.string(Q.t.pnsAS2)),
                                    (0, i.jsx)(_.D, {
                                        onClick: function () {
                                            n &&
                                                (L?.(),
                                                em ||
                                                    D ||
                                                    Y.default.track(P.HAw.EMOJI_UPSELL_POPOUT_MORE_EMOJIS_OPENED, eh),
                                                eg(!em));
                                        },
                                        className: et.wK,
                                        children: (0, i.jsxs)(S.A, {
                                            children: [
                                                (0, i.jsx)(c.E, {
                                                    className: et.__invalid_showMoreEmojisLabel,
                                                    "aria-label": t,
                                                    variant: "body-xs/normal",
                                                    color: "none",
                                                    children: t,
                                                }),
                                                (0, i.jsx)(A.ChevronSmallDownIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: s()(et.ZB, { [et.cP]: !em }),
                                                }),
                                            ],
                                        }),
                                    })),
                                    null != a.emojiId &&
                                        em &&
                                        (0, i.jsx)(es, {
                                            emojiId: a.emojiId,
                                            expressionSourceGuild: h,
                                            popoutData: e_,
                                            onClose: y,
                                            hasJoinedEmojiSourceGuild: q,
                                            isDisplayingButtonInTopSection: eI || ep,
                                        }),
                                ],
                            }),
                    ],
                })),
        ],
    });
}
function es(e) {
    let {
            emojiId: t,
            expressionSourceGuild: n,
            hasJoinedEmojiSourceGuild: r,
            popoutData: a,
            onClose: s,
            isDisplayingButtonInTopSection: l,
        } = e,
        o = (n?.emojis ?? [])
            .slice(0, 13)
            .filter((e) => e.id !== t)
            .slice(0, 12),
        { type: d, description: u } = a;
    return (0, i.jsxs)("div", {
        className: et.LX,
        children: [
            r
                ? null
                : o.map((e) => {
                      let t = e.name?.trim(),
                          n = null == t || "" === t ? Q.intl.string(Q.t["1LJjZD"]) : e.require_colons ? `:${t}:` : t;
                      return (0, i.jsx)(
                          h.m,
                          {
                              text: n,
                              ariaHidden: !0,
                              ...J.Uk,
                              children: (0, i.jsx)(p.A, {
                                  className: et.Th,
                                  emojiId: e.id,
                                  animated: e.animated,
                                  alt: n,
                              }),
                          },
                          e.id,
                      );
                  }),
            !l &&
                (d === X.u.GET_PREMIUM
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: et.lI,
                                  children: (0, i.jsx)(B.A, {
                                      subscriptionTier: ee.pe.TIER_2,
                                      buttonTextOverride: a.text,
                                      fullWidth: !0,
                                      onClick: () => s(),
                                  }),
                              }),
                              null != u &&
                                  (0, i.jsx)("div", {
                                      className: et.vd,
                                      children: (0, i.jsx)(c.E, {
                                          variant: "body-sm/medium",
                                          "aria-label": u,
                                          children: u,
                                      }),
                                  }),
                          ],
                      })
                    : d === X.u.JOIN_GUILD
                      ? (0, i.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: et.lI,
                            children: (0, i.jsx)(f.$, {
                                variant: "primary",
                                size: "sm",
                                text: a.text,
                                fullWidth: !0,
                                onClick: () => {
                                    (0, $.Z2)(n.id, {});
                                },
                            }),
                        })
                      : null),
        ],
    });
}
