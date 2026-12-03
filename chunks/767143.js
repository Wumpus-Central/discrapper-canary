var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(613412),
    o = n(855986),
    c = n(3026),
    u = n(305866),
    d = n(834730),
    m = n(939249),
    h = n(534514),
    x = n(821609),
    p = n(847374),
    j = n(866665),
    f = n(778858),
    g = n(565645),
    v = n(793574),
    N = n(688810),
    I = n(139286),
    b = n(235986),
    E = n(573435),
    A = n(836039),
    C = n(490035),
    T = n(433716),
    _ = n(695282),
    y = n(624793),
    S = n(731383),
    O = n(682163),
    R = n(714991),
    G = n(492494),
    M = n(384684),
    D = n(985242),
    k = n(87719),
    P = n(465794),
    w = n(976860),
    L = n(309010),
    U = n(967198),
    B = n(287809),
    V = n(129230),
    z = n(486020),
    W = n(449054),
    F = n(463057),
    H = n(450707),
    J = n(483407),
    K = n(188645),
    q = n(652215),
    $ = n(746080),
    Y = n(682901),
    X = n(792996),
    Z = n(844749);
let Q = (e) => {
    let t,
        {
            expressionSourceGuild: n,
            hasJoinedExpressionSourceGuild: s,
            isDisplayingJoinGuildButtonInPopout: a,
            closePopout: r,
        } = e,
        { id: o, icon: u, name: x } = n,
        p = z.Ay.getGuildIconURL({ id: o, icon: u, size: 32, canAnimate: !0 }),
        j = (s = s ?? !0) || n.isDiscoverable();
    function f() {
        n.isDiscoverable() ? (r(), (0, W.Z2)(o, {})) : s && (r(), (0, w.pX)(q.BVt.CHANNEL(o, L.Ay.getChannelId(o))));
    }
    let g = n.isDiscoverable() && null != n.presenceCount;
    return (0, l.jsxs)(b.A, {
        align: b.A.Align.CENTER,
        children: [
            (0, l.jsx)(E.Ay, {
                mask: E.Ay.Masks.SQUIRCLE,
                width: 32,
                height: 32,
                className: Z.__invalid_guildIconContainer,
                children:
                    null != p && j
                        ? (0, l.jsxs)(m.D, {
                              "aria-label": x,
                              onClick: f,
                              children: [(0, l.jsx)("img", { src: p, alt: "", className: Z.$f }), " :"],
                          })
                        : (0, l.jsx)(O.Ay, { size: O.Ay.Sizes.SMALL, className: Z.oi, guild: n }),
            }),
            (0, l.jsxs)(b.A, {
                direction: b.A.Direction.VERTICAL,
                className: i()(Z.__invalid_guildInformation, Z.bM),
                children: [
                    (0, l.jsxs)(b.A, {
                        align: b.A.Align.CENTER,
                        children: [
                            (0, l.jsx)(R.A, { guild: n, className: Z.n2 }),
                            j
                                ? (0, l.jsx)(m.D, {
                                      onClick: f,
                                      className: Z.bM,
                                      children: (0, l.jsx)(h.D, {
                                          className: Z.J5,
                                          variant: "heading-sm/semibold",
                                          children: (0, l.jsx)(c.A, { children: x }),
                                      }),
                                  })
                                : (0, l.jsx)(h.D, {
                                      variant: "heading-sm/semibold",
                                      children: (0, l.jsx)(c.A, { children: x }),
                                  }),
                        ],
                    }),
                    (0, l.jsx)(b.A, {
                        align: b.A.Align.CENTER,
                        children: g
                            ? ((t = !a && !s),
                              (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      (0, l.jsx)(d.E, {
                                          variant: "body-xs/normal",
                                          color: "text-default",
                                          children: X.intl.format(X.t["LC+S+m"], { membersOnline: n.presenceCount }),
                                      }),
                                      (0, l.jsx)("div", { className: Z.zk }),
                                      t
                                          ? (0, l.jsx)(m.D, {
                                                className: Z.Ki,
                                                onClick: f,
                                                children: (0, l.jsx)(d.E, {
                                                    variant: "body-xs/normal",
                                                    color: "text-link",
                                                    children: X.intl.string(X.t.riu2R5),
                                                }),
                                            })
                                          : (0, l.jsx)(d.E, {
                                                variant: "body-xs/normal",
                                                color: "text-default",
                                                children: X.intl.string(X.t.inyJqO),
                                            }),
                                  ],
                              }))
                            : (0, l.jsx)(d.E, {
                                  variant: "body-xs/normal",
                                  color: "text-default",
                                  children: X.intl.string(X.t.H29mx4),
                              }),
                    }),
                ],
            }),
        ],
    });
};
function ee(e) {
    let t,
        n,
        {
            node: a,
            sourceType: c,
            expressionSourceApplication: u,
            expressionSourcePack: h,
            expressionSourceGuild: j,
            joinedEmojiSourceGuildRecord: E,
            closePopout: _,
            onToggleShowMoreEmojis: O,
            guildEmoji: R,
            demoMode: w = !1,
            nonce: L,
        } = e,
        z = (0, o.bG)([B.default], () => B.default.getCurrentUser()),
        W = (0, C.H)("message_emoji_details"),
        J = (0, o.bG)([U.A], () => U.A.getGuildId()),
        ee = F.Ay.isPremium(z),
        en = null != J && (J === j?.id || J === E?.id),
        el = null != E,
        es = j?.isDiscoverable() ?? !1;
    w && ((ee = !0), (es = !0), (el = !1), (en = !1));
    let ea = {
            page: null != (0, o.bG)([U.A], () => U.A.getGuildId()) ? q.liQ.GUILD_CHANNEL : q.liQ.DM_CHANNEL,
            section: q.JJy.EMOJI_UPSELL_POPOUT,
        },
        {
            isRoleSubscriptionEmoji: ei,
            isUnusableRoleSubscriptionEmoji: er,
            userIsRoleSubscriber: eo,
        } = s.useMemo(
            () =>
                null == R
                    ? { isRoleSubscriptionEmoji: !1, isUnusableRoleSubscriptionEmoji: !1, userIsRoleSubscriber: !1 }
                    : {
                          isRoleSubscriptionEmoji: G.kT(R),
                          isUnusableRoleSubscriptionEmoji: G.JN(R, J ?? void 0),
                          userIsRoleSubscriber: M.A.getUserSubscriptionRoles(R.guildId).size > 0,
                      },
            [R, J],
        ),
        ec = !!er && (0, A.tE)(R?.guildId),
        { analyticsLocations: eu } = (0, N.Ay)(v.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_TEXT_POPOVER_UPSELL);
    (0, I.A)(
        {
            type: r.ImpressionTypes.MODAL,
            name: r.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
            properties: { location_stack: eu, emoji_guild_id: R?.guildId ?? null, emoji_id: R?.id ?? null },
        },
        { disableTrack: !ei },
    );
    let ed = U.A.getGuildId(),
        em = (0, H.O)({
            sourceType: c,
            expressionSourceApplication: u,
            isPremium: ee,
            hasJoinedEmojiSourceGuild: el,
            isRoleSubscriptionEmoji: ei,
            isUnusableRoleSubscriptionEmoji: er,
            userIsRoleSubscriber: eo,
            emojiComesFromCurrentGuild: en,
            isDiscoverable: es,
            shouldHideRoleSubscriptionCTA: ec,
            onOpenPremiumSettings: () => {
                (_(),
                    V.default.track(q.HAw.PREMIUM_PROMOTION_OPENED, {
                        location_page: ea.page,
                        location_section: ea.section,
                    }),
                    (0, k.e)());
            },
        }),
        eh = el && er && !ec && ((ee && ei) || !ee),
        ex = W && c === y.rV.PACK && null != h,
        ep = em.emojiDescription,
        ej = (0, S.i)({
            emojiId: a.emojiId,
            currentGuildId: ed,
            popoutData: em,
            emojiSourceGuildId: j?.id,
            nonce: L,
            demoMode: w,
        }),
        ef = em.type === H.u.JOIN_GUILD,
        eg = em.type === H.u.GET_PREMIUM,
        [ev, eN] = s.useState(!1),
        eI = es || (el && !en) || null != j;
    return (0, l.jsxs)(K.Uq, {
        className: i()(Z.Bm, Z.Os, { [Z.x1]: ex }),
        children: [
            (function () {
                async function e() {
                    if (w || null == j || el) return;
                    _();
                    let e = j.id;
                    try {
                        (await f.A.joinGuild(e), f.A.transitionToGuildSync(e));
                    } catch {}
                }
                let t = !el && es;
                return (0, l.jsxs)("div", {
                    className: Z.gH,
                    children: [
                        (0, l.jsxs)(b.A, {
                            children: [
                                (0, l.jsx)(g.A, {
                                    className: Z.P$,
                                    emojiId: a.emojiId,
                                    emojiName: a.name,
                                    animated: a.animated,
                                    size: "jumbo",
                                }),
                                (0, l.jsxs)(b.A, {
                                    direction: b.A.Direction.VERTICAL,
                                    justify: b.A.Justify.CENTER,
                                    className: Z.bM,
                                    children: [
                                        (0, l.jsx)(d.E, {
                                            variant: "body-md/semibold",
                                            className: Z.cC,
                                            children: a.name,
                                        }),
                                        !ex &&
                                            null != ep &&
                                            (0, l.jsx)(d.E, {
                                                variant: "body-sm/normal",
                                                className: Z.t,
                                                children: ep,
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        eg
                            ? (0, l.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: Z.lI,
                                  children: (0, l.jsx)(P.A, {
                                      subscriptionTier: Y.pe.TIER_2,
                                      size: "sm",
                                      fullWidth: !0,
                                      buttonTextOverride: em.text,
                                      onSubscribeModalClose: (t) => (t ? e() : _()),
                                      postSuccessGuild: t ? (j ?? void 0) : void 0,
                                      premiumModalAnalyticsLocation: ea,
                                  }),
                              })
                            : ef
                              ? (0, l.jsx)("div", {
                                    "data-button-hoisted-classname-wrapper": !0,
                                    className: Z.lI,
                                    children: (0, l.jsx)(x.$, {
                                        variant: "primary",
                                        size: "sm",
                                        text: em.text,
                                        fullWidth: !0,
                                        onClick: e,
                                    }),
                                })
                              : void 0,
                        eh &&
                            (0, l.jsx)(D.A, {
                                text: eo ? X.intl.string(X.t.yma8Vp) : X.intl.string(X.t.nN2DIo),
                                size: "sm",
                                fullWidth: !0,
                                onClick: function () {
                                    (_(),
                                        E?.id != null &&
                                            f.A.transitionToGuildSync(
                                                E.id,
                                                {
                                                    sourceLocationStack: [
                                                        v.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_TEXT_POPOVER_UPSELL,
                                                    ],
                                                },
                                                $.VV.ROLE_SUBSCRIPTIONS,
                                            ));
                                },
                            }),
                    ],
                });
            })(),
            ex &&
                (0, l.jsx)(T.A, {
                    pack: h,
                    isNitroTier2: F.Ay.isPremium(z, Y.PremiumTypes.TIER_2),
                    surface: "message_emoji_popout",
                    onClose: _,
                }),
            eI &&
                ((n = null != j && !el && es && (j?.emojis?.length ?? 0) > 1),
                (0, l.jsxs)("div", {
                    className: Z.tl,
                    children: [
                        (0, l.jsx)(d.E, {
                            className: Z.YW,
                            variant: "body-sm/medium",
                            color: "text-subtle",
                            children: el ? X.intl.string(X.t.ohTzZH) : X.intl.string(X.t["eLfh+a"]),
                        }),
                        (0, l.jsx)(Q, {
                            expressionSourceGuild: j ?? y.GO.createFromGuildRecord(E),
                            hasJoinedExpressionSourceGuild: el,
                            isDisplayingJoinGuildButtonInPopout: ef,
                            closePopout: _,
                        }),
                        n &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    ((t = X.intl.string(X.t.pnsAS2)),
                                    (0, l.jsx)(m.D, {
                                        onClick: function () {
                                            n &&
                                                (O?.(),
                                                ev ||
                                                    w ||
                                                    V.default.track(q.HAw.EMOJI_UPSELL_POPOUT_MORE_EMOJIS_OPENED, ej),
                                                eN(!ev));
                                        },
                                        className: Z.wK,
                                        children: (0, l.jsxs)(b.A, {
                                            children: [
                                                (0, l.jsx)(d.E, {
                                                    className: Z.__invalid_showMoreEmojisLabel,
                                                    "aria-label": t,
                                                    variant: "body-xs/normal",
                                                    color: "none",
                                                    children: t,
                                                }),
                                                (0, l.jsx)(p.ChevronSmallDownIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: i()(Z.ZB, { [Z.cP]: !ev }),
                                                }),
                                            ],
                                        }),
                                    })),
                                    null != a.emojiId &&
                                        ev &&
                                        (0, l.jsx)(et, {
                                            emojiId: a.emojiId,
                                            expressionSourceGuild: j,
                                            popoutData: em,
                                            onClose: _,
                                            hasJoinedEmojiSourceGuild: el,
                                            isDisplayingButtonInTopSection: ef || eg,
                                        }),
                                ],
                            }),
                    ],
                })),
        ],
    });
}
function et(e) {
    let {
            emojiId: t,
            expressionSourceGuild: n,
            hasJoinedEmojiSourceGuild: s,
            popoutData: a,
            onClose: i,
            isDisplayingButtonInTopSection: r,
        } = e,
        o = (n?.emojis ?? [])
            .slice(0, 13)
            .filter((e) => e.id !== t)
            .slice(0, 12),
        { type: c, description: u } = a;
    return (0, l.jsxs)("div", {
        className: Z.LX,
        children: [
            s
                ? null
                : o.map((e) =>
                      (0, l.jsx)(
                          j.m,
                          {
                              text: e.require_colons ? `:${e.name}:` : e.name,
                              ...K.Uk,
                              children: (0, l.jsx)(g.A, { className: Z.Th, emojiId: e.id, animated: e.animated }),
                          },
                          e.id,
                      ),
                  ),
            !r &&
                (c === H.u.GET_PREMIUM
                    ? (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  "data-button-hoisted-classname-wrapper": !0,
                                  className: Z.lI,
                                  children: (0, l.jsx)(P.A, {
                                      subscriptionTier: Y.pe.TIER_2,
                                      buttonTextOverride: a.text,
                                      fullWidth: !0,
                                      onClick: () => i(),
                                  }),
                              }),
                              null != u &&
                                  (0, l.jsx)("div", {
                                      className: Z.vd,
                                      children: (0, l.jsx)(d.E, {
                                          variant: "body-sm/medium",
                                          "aria-label": u,
                                          children: u,
                                      }),
                                  }),
                          ],
                      })
                    : c === H.u.JOIN_GUILD
                      ? (0, l.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: Z.lI,
                            children: (0, l.jsx)(x.$, {
                                variant: "primary",
                                size: "sm",
                                text: a.text,
                                fullWidth: !0,
                                onClick: () => {
                                    (0, W.Z2)(n.id, {});
                                },
                            }),
                        })
                      : null),
        ],
    });
}
n.d(
    t,
    {},
    {
        G7: Q,
        MV: function (e) {
            let { node: t } = e;
            (0, S.i)({ emojiId: t.emojiId, currentGuildId: U.A.getGuildId() });
            let n = (0, J.A)(t.name),
                s = n !== t.name;
            return (0, l.jsx)(u.l, {
                children: (0, l.jsx)(K.Uq, {
                    className: Z.Os,
                    children: (0, l.jsxs)(b.A, {
                        className: Z.gH,
                        children: [
                            (0, l.jsx)(g.A, {
                                emojiName: t.name,
                                className: Z.P$,
                                src: t.src,
                                animated: !1,
                                size: "jumbo",
                            }),
                            (0, l.jsxs)(b.A, {
                                direction: b.A.Direction.VERTICAL,
                                justify: b.A.Justify.CENTER,
                                className: Z.bM,
                                children: [
                                    (0, l.jsx)(d.E, {
                                        className: Z.cC,
                                        variant: "body-md/semibold",
                                        children: s ? (0, l.jsx)("div", { className: Z.Gl, children: n }) : n,
                                    }),
                                    (0, l.jsx)(d.E, {
                                        variant: "body-sm/normal",
                                        className: Z.t,
                                        children: X.intl.string(X.t.sXdH8c),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            });
        },
        iP: function (e) {
            let { node: t, closePopout: n, refreshPositionKey: s, nonce: a } = e,
                {
                    expressionSourceGuild: i,
                    expressionSourceApplication: r,
                    expressionSourcePack: o,
                    sourceType: c,
                    joinedEmojiSourceGuildRecord: d,
                    emoji: m,
                    isFetching: h,
                } = (0, _.y)({ emojiId: t.emojiId, refreshPositionKey: s });
            return h
                ? (0, l.jsx)(K.Y0, {})
                : (0, l.jsx)(u.l, {
                      "aria-label": t.name,
                      children: (0, l.jsx)(ee, {
                          node: t,
                          sourceType: c,
                          expressionSourceApplication: r,
                          expressionSourcePack: o,
                          guildEmoji: m ?? void 0,
                          expressionSourceGuild: i,
                          joinedEmojiSourceGuildRecord: d,
                          closePopout: n,
                          onToggleShowMoreEmojis: s,
                          demoMode: !1,
                          nonce: a,
                      }),
                  });
        },
        mG: et,
        sX: ee,
    },
);
