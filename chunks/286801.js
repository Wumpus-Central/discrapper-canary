t.d(n, { VO: () => nU, Ay: () => nH, Av: () => nL });
var l = t(477900),
    i = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(284009),
    o = t.n(r),
    c = t(837381),
    u = t(762230),
    d = t(855986),
    g = t(559106),
    m = t(939249),
    A = t(775602),
    p = t(657265),
    f = t(906137),
    h = t(181041),
    y = t(828488),
    E = t(461207),
    I = t(256331),
    C = t(93474),
    b = t(384231),
    v = t(853145),
    k = t(9842),
    S = t(69282),
    R = t(976860),
    M = t(253932),
    x = t(734057),
    P = t(580745),
    _ = t(661191),
    j = t(521427),
    T = t(432005),
    N = t(375901),
    D = t(143413),
    w = t(763754),
    G = t(245748),
    O = t(491182),
    L = t(860227),
    U = t(537174),
    F = t(21299),
    H = t(516287),
    B = t(966608),
    K = t(843626),
    J = t(294454),
    q = t(857071),
    V = t(517997),
    $ = t(406704),
    z = t(747926),
    W = t(54570),
    Y = t(8880),
    X = t(46653),
    Z = t(834942),
    Q = t(596344),
    ee = t(576705),
    en = t(957565),
    et = t(203982),
    el = t(723702),
    ei = t(697470),
    es = t(492841),
    ea = t(707985),
    er = t(519222),
    eo = t(652215);
let ec = function (e, n, t) {
    let l = i.useRef(t);
    return (
        (l.current = t),
        i.useCallback(
            (t) => {
                if (!l.current || t.target !== t.currentTarget) return;
                let i = !t.altKey && !t.ctrlKey && !t.metaKey && !t.shiftKey,
                    s = t.altKey && !(t.ctrlKey || t.metaKey || t.shiftKey),
                    a = t.ctrlKey && !(t.altKey || t.metaKey || t.shiftKey),
                    r = t.metaKey && !(t.altKey || t.ctrlKey || t.shiftKey),
                    o = t.shiftKey && !(t.altKey || t.ctrlKey || t.metaKey),
                    c = Q.A.getMessage(n, e),
                    u = x.A.getChannel(n);
                if (null == c || null == u) return;
                let d = X.default.getId();
                switch (t.key.toLowerCase()) {
                    case "backspace":
                        i &&
                            (ee.A.can(eo.xBc.MANAGE_MESSAGES, u) || c.canDeleteOwnMessage(d)) &&
                            (t.preventDefault(), (0, er.RC)(u, c, t));
                        break;
                    case "c":
                        ((0, el.cX)() ? r : a) && en.p5 && (t.preventDefault(), (0, en.C)(c.content));
                        break;
                    case "e":
                        i && !u.isSystemDM() && (0, ei.A)(c, d) && (t.preventDefault(), (0, er.u_)(u, c));
                        break;
                    case "p":
                        (i || o) && (0, es.A)(c, u) && (t.preventDefault(), (0, er.rS)(u, c, t));
                        break;
                    case "+":
                        (i || o) &&
                            (function (e) {
                                let n = null == e.guild_id || Z.A.canChatInGuild(e.guild_id),
                                    t = M.jW.getSetting(),
                                    { disableReactionCreates: l } = (0, ea.A)({
                                        channel: e,
                                        canChat: n,
                                        renderReactions: t,
                                        canAddNewReactions: n && ee.A.can(eo.xBc.ADD_REACTIONS, e),
                                        isLurking: null != e.guild_id && q.A.isLurking(e.guild_id),
                                        isActiveChannelOrUnarchivableThread: (0, $.jr)(e),
                                    });
                                return !l && t;
                            })(u) &&
                            (t.preventDefault(),
                            et._.dispatchKeyed(eo.zOV.TOGGLE_REACTION_POPOUT, c.id, { emojiPicker: !0 }));
                        break;
                    case "r":
                        (i || o) && (0, V.r)(u, c) && (t.preventDefault(), (0, er.$b)(u, c, t));
                        break;
                    case "f":
                        (i || o) &&
                            (0, K.p)(c) &&
                            (t.preventDefault(), (0, J.fO)({ message: c, source: "keyboard-shortcut" }));
                        break;
                    case "s":
                        i &&
                            "" !== c.content &&
                            (t.preventDefault(),
                            t.stopPropagation(),
                            Y.A.isSpeakingMessage(n, e) ? (0, W.pr)() : (0, W.kP)(u, c));
                        break;
                    case "t":
                        if (i && (0, $.D1)(u, c)) (t.preventDefault(), (0, z.Tv)(u, c, "Message Shortcut"));
                        else if (c.hasFlag(eo.pr7.HAS_THREAD)) {
                            let e = x.A.getChannel(_.default.castMessageIdAsChannelId(c.id));
                            null != e && (i || o) && (t.preventDefault(), (0, z.JA)(e, o));
                        }
                        break;
                    case "enter":
                        s && (t.preventDefault(), (0, er.cl)(u, c));
                        break;
                    case "escape":
                        P.A.isEditing(u.id, c.id) ? B.A.endEditMessage(u.id) : et._.dispatch(eo.jej.TEXTAREA_FOCUS);
                }
            },
            [e, n],
        )
    );
};
var eu = t(754459),
    ed = t(538355),
    eg = t(824556),
    em = t(699352),
    eA = t(469759);
t(938796);
var ep = t(665260),
    ef = t(732787),
    eh = t.n(ef),
    ey = t(311283),
    eE = t(834730),
    eI = t(473935),
    eC = t(173936),
    eb = t(290136),
    ev = t(666492),
    ek = t(606096),
    eS = t(997146),
    eR = t(366605),
    eM = t(163328),
    ex = t(110384),
    eP = t(22231),
    e_ = t(563119),
    ej = t(581925),
    eT = t(778492),
    eN = t(241326),
    eD = t(954040),
    ew = t(365199),
    eG = t(417270),
    eO = t(565645),
    eL = t(812930),
    eU = t(822123),
    eF = t(7584),
    eH = t(635222),
    eB = t(969043),
    eK = t(427209),
    eJ = t(964363),
    eq = t(973196),
    eV = t(649963),
    e$ = t(815807),
    ez = t(429433),
    eW = t(738125),
    eY = t(85109),
    eX = t(71393),
    eZ = t(129230),
    eQ = t(690521),
    e0 = t(403362),
    e1 = t(628691),
    e5 = t(194085),
    e7 = t(81612),
    e6 = t(607399),
    e9 = t(460905),
    e2 = t(146587);
function e3(e) {
    let { channel: n, message: t, togglePopout: s, renderEmojiPicker: a, shouldShow: r } = e,
        o = i.useRef(null);
    return (0, l.jsx)(eD.Y, {
        targetElementRef: o,
        animation: eD.Y.Animation.FADE,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return a(n, t, l, !1);
        },
        shouldShow: r,
        onRequestClose: s,
        position: e6.Fr ? "top" : "left",
        align: e6.Fr ? "center" : "top",
        clickTrap: !0,
        children: () =>
            (0, l.jsx)(
                e5.qv,
                { ref: o, label: e2.intl.string(e2.t.lfIHs4), icon: e9.ReactionIcon, onClick: s },
                "add-reaction",
            ),
    });
}
var e4 = t(405996),
    e8 = t(307731),
    ne = t(338373);
let nn = [eF.Ay.getByName("100"), eF.Ay.getByName("laughing"), eF.Ay.getByName("sparkling_heart")].filter(e0.Vq);
function nt(e) {
    e.stopPropagation();
}
function nl(e) {
    let { message: n, channel: t, canReport: l, onClose: i, updatePosition: s } = e;
    return (0, e4.c)({
        message: n,
        channel: t,
        textSelection: "",
        favoriteableType: null,
        favoriteableId: null,
        favoriteableName: null,
        itemHref: void 0,
        itemSrc: void 0,
        itemSafeSrc: void 0,
        itemTextContent: void 0,
        canReport: l,
        onHeightUpdate: s,
        onClose: i,
        navId: "message-actions",
        ariaLabel: e2.intl.string(e2.t.Lv7LxN),
    });
}
let ni = i.memo(function (e) {
    let { channel: n, message: t } = e,
        i = (0, eU.QZ)(n.guild_id).filter(
            (e) =>
                !eQ.Ay.isEmojiFilteredOrLocked({
                    emoji: e,
                    channel: n,
                    intention: e8.EmojiIntention.REACTION,
                    guildId: n.guild_id,
                }),
        ),
        s = (i.length >= 3 ? i : [...(0, eH.A)(i.concat(nn)).values()]).slice(0, 3),
        a = t.reactions.filter((e) => e.me);
    return (0, l.jsx)(l.Fragment, {
        children: s.map((e) => {
            let i = a.find((n) => (0, e$.i6)(n.emoji, (0, e$.jq)(e))),
                s = null != i ? e2.intl.string(e2.t.wunKKA) : e2.intl.string(e2.t.XVx5BN),
                r = null == e.id ? e.uniqueName : e.name,
                o =
                    null != i
                        ? e2.intl.formatToPlainString(e2.t.vjeruO, { emojiName: r })
                        : e2.intl.formatToPlainString(e2.t.L1JQwE, { emojiName: r });
            return (0, l.jsx)(
                e5.qv,
                {
                    tooltipText: (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(eE.E, {
                                variant: "body-sm/medium",
                                color: "text-strong",
                                className: ne.zM,
                                children: `:${e.name}:`,
                            }),
                            (0, l.jsx)(eE.E, {
                                variant: "body-xs/normal",
                                color: "text-default",
                                className: ne.zM,
                                children: s,
                            }),
                        ],
                    }),
                    label: o,
                    onClick: function () {
                        return nr({
                            type: null != i ? "remove" : "add",
                            emoji: e,
                            channel: n,
                            message: t,
                            location: eV.qN.MESSAGE_HOVER_BAR,
                        });
                    },
                    children: (0, l.jsx)(eO.A, {
                        emojiId: e.id,
                        emojiName: null == e.id ? e.surrogates : e.name,
                        animated: e.animated,
                        size: "reaction",
                        alt: "",
                        className: ne.Zg,
                        canSelect: !1,
                    }),
                },
                `${e.id ?? 0}:${e.name}`,
            );
        }),
    });
});
function ns(e) {
    let {
            channel: n,
            message: t,
            canCopy: s,
            canPin: a,
            canDelete: r,
            canReport: o,
            canEdit: c,
            canPublish: u,
            canReact: g,
            canConfigureJoin: m,
            canReply: p,
            canStartThread: f,
            canViewThread: h,
            canForward: y,
            canManageOfficialMessages: E,
            isGuildOfficial: I,
            isExpanded: C,
            showMoreUtilities: b,
            showEmojiPicker: v,
            isMessageBookmark: k,
            isMessageReminder: S,
            setPopout: R,
            hasDeveloperMode: x,
            isFocused: P,
        } = (function (e) {
            let {
                    channel: n,
                    message: t,
                    showEmojiPicker: l,
                    showEmojiBurstPicker: i,
                    showMoreUtilities: s,
                    messageWindow: a,
                    setPopout: r,
                    isFocused: o,
                } = e,
                { author: c } = t,
                u = (0, d.bG)([eX.A], () => eX.A.getGuild(n.guild_id), [n.guild_id]),
                g = (0, d.bG)([X.default], () => X.default.getId()),
                m = (0, $.Id)(n),
                p = (0, $.s5)(n),
                { firstMessage: f } = (0, d.bG)([eB.A], () => eB.A.getMessage(n.id), [n.id]),
                h = M.jW.useSetting(),
                y = M.Q_.useSetting(),
                E = (0, d.bG)([Z.A], () => null == n.guild_id || Z.A.canChatInGuild(n.guild_id), [n]),
                {
                    canManageMessages: I,
                    canAddNewReactions: C,
                    canSendMessages: b,
                } = (0, d.cf)(
                    [ee.A],
                    () => ({
                        canAddNewReactions: E && ee.A.can(eo.xBc.ADD_REACTIONS, n),
                        canManageMessages: ee.A.can(eo.xBc.MANAGE_MESSAGES, n),
                        canSendMessages: ee.A.can(eo.xBc.SEND_MESSAGES, n),
                    }),
                    [n, E],
                ),
                v = (0, eq.A)(),
                k = (0, V.u)(n, t) && !v,
                S = (0, $.n)(n, t),
                R = (0, $.R)(t),
                x = (0, d.bG)([q.A], () => null != n.guild_id && q.A.isLurking(n.guild_id), [n]),
                P = c.id === g,
                _ = (I || t.canDeleteOwnMessage(g)) && m && !eo.MRS.UNDELETABLE.has(t.type);
            (t.type === eo.lAJ.AUTO_MODERATION_ACTION && (_ = _ && I),
                n.isModeratorReportChannel() && (_ = _ && t.id !== f?.id && !(0, D.A)(t)));
            let T = (0, e1.ul)(t),
                N = (0, es.A)(t, n),
                w = !n.isSystemDM() && (0, ei.A)(t, g) && m && !p,
                { disableReactionCreates: G } = (0, ea.A)({
                    channel: n,
                    canChat: E,
                    renderReactions: h,
                    canAddNewReactions: C,
                    isLurking: x,
                    isActiveChannelOrUnarchivableThread: m,
                }),
                O =
                    n.type === eo.rbe.GUILD_ANNOUNCEMENT &&
                    null != u &&
                    u.features.has(eo.GuildFeatures.NEWS) &&
                    b &&
                    (P || I) &&
                    (0, eL.A)(t),
                L = n.getGuildId(),
                U =
                    null != L &&
                    t.type === eo.lAJ.USER_JOIN &&
                    ee.A.canWithPartialContext(eo.xBc.MANAGE_GUILD, { guildId: L }),
                F = (0, K.m)(t),
                H = (0, j.kn)(t, n, "MessageHoverBar"),
                B = t.hasFlag(eo.pr7.IS_GUILD_OFFICIAL),
                { isMessageBookmark: J, isMessageReminder: z } = (0, d.cf)([eY.A], () => ({
                    isMessageBookmark: eY.A.isMessageBookmarked(n.id, t.id),
                    isMessageReminder: eY.A.isMessageReminder(n.id, t.id),
                })),
                W = (0, ey.A)(a),
                Y = (0, d.bG)([A.Ay], () => A.Ay.keyboardModeEnabled);
            return {
                channel: n,
                message: t,
                canPin: N,
                canEdit: w,
                canDelete: _,
                canReport: T,
                canReply: k,
                canStartThread: S,
                canViewThread: R,
                canForward: F,
                canManageOfficialMessages: H,
                isGuildOfficial: B,
                canCopy: en.p5,
                hasDeveloperMode: y,
                canReact: !G && h,
                canPublish: O,
                canConfigureJoin: U,
                isExpanded: W && !Y && !l && !i && !s,
                showEmojiPicker: l,
                showEmojiBurstPicker: i,
                showMoreUtilities: s,
                isMessageBookmark: J,
                isMessageReminder: z,
                setPopout: r,
                isFocused: o,
            };
        })(e),
        _ = i.useRef(null),
        T = i.useCallback(() => {
            (b ||
                eZ.default.track(eo.HAw.MESSAGE_POPOUT_MENU_OPENED_DESKTOP, {
                    message_id: t.id,
                    channel: t.channel_id,
                    location: "expanding_buttons",
                }),
                R({ moreUtilities: !b }));
        }, [b, R, t]),
        N = i.useCallback(() => {
            R({ emojiPicker: !v });
        }, [v, R]),
        w = (0, $.Id)(n),
        G = t.hasFlag(eo.pr7.CROSSPOSTED);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            C
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          s && x
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t.zBoHlf),
                                        icon: eI.IdIcon,
                                        onClick: (e) => (0, er.DT)(n, t, e),
                                    },
                                    "copy-id",
                                )
                              : null,
                          s
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t.WqhZss),
                                        icon: eC.LinkIcon,
                                        onClick: () => (0, er.S)(n, t),
                                    },
                                    "copy-link",
                                )
                              : null,
                          m
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t.NpHUi1),
                                        icon: eb.CircleQuestionIcon,
                                        onClick: () => (0, er.vc)(n),
                                    },
                                    "configure",
                                )
                              : null,
                          w
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t.RpE9k7),
                                        icon: ev.ChatMarkUnreadIcon,
                                        onClick: () => (0, er.cl)(n, t),
                                    },
                                    "mark-unread",
                                )
                              : null,
                          S
                              ? null
                              : (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: k ? e2.intl.string(e2.t.LHUP9D) : e2.intl.string(e2.t["9p3D9p"]),
                                        icon: k ? ek.BookmarkIcon : eS.BookmarkOutlineIcon,
                                        onClick: () => {
                                            var e;
                                            return k
                                                ? void (0, e7.x)({ channelId: n.id, messageId: t.id, displayToast: !0 })
                                                : ((e = eW.r.MESSAGE_TOOLBAR),
                                                  void (0, e7.Y)({
                                                      channelId: n.id,
                                                      messageId: t.id,
                                                      displayToast: !0,
                                                      source: e,
                                                  }));
                                        },
                                    },
                                    "bookmark",
                                ),
                          a
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: t.pinned ? e2.intl.string(e2.t["Bse+F/"]) : e2.intl.string(e2.t.CvQ18w),
                                        icon: eR.PinIcon,
                                        onClick: (e) => (0, er.rS)(n, t, e),
                                    },
                                    "pin",
                                )
                              : null,
                          f && y
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t.rBIGBL),
                                        icon: eM.ThreadIcon,
                                        onClick: () => (0, er.Nw)(n, t),
                                    },
                                    "thread",
                                )
                              : null,
                          p && c
                              ? (0, l.jsx)(
                                    e5.qv,
                                    {
                                        label: e2.intl.string(e2.t["5IEsGx"]),
                                        icon: ex.ArrowAngleLeftUpIcon,
                                        onClick: (e) => (0, er.$b)(n, t, e),
                                    },
                                    "reply-self",
                                )
                              : null,
                      ],
                  })
                : null,
            g
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          C
                              ? null
                              : (0, l.jsxs)(l.Fragment, {
                                    children: [(0, l.jsx)(ni, { channel: n, message: t }), (0, l.jsx)(e5.$$, {})],
                                }),
                          (0, l.jsx)(e3, {
                              togglePopout: N,
                              renderEmojiPicker: no,
                              shouldShow: v,
                              isFocused: P,
                              channel: n,
                              message: t,
                          }),
                      ],
                  })
                : null,
            p && !c
                ? (0, l.jsx)(
                      e5.qv,
                      {
                          label: e2.intl.string(e2.t["5IEsGx"]),
                          icon: ex.ArrowAngleLeftUpIcon,
                          onClick: (e) => (0, er.$b)(n, t, e),
                      },
                      "reply-other",
                  )
                : null,
            c
                ? (0, l.jsx)(
                      e5.qv,
                      { label: e2.intl.string(e2.t.bt75uw), icon: eP.PencilIcon, onClick: () => (0, er.u_)(n, t) },
                      "edit",
                  )
                : null,
            y
                ? (0, l.jsx)(
                      e5.qv,
                      { label: e2.intl.string(e2.t.I3ltXO), icon: eK.A, onClick: () => (0, er.Z4)(n, t) },
                      "forward",
                  )
                : null,
            f && !y
                ? (0, l.jsx)(
                      e5.qv,
                      { label: e2.intl.string(e2.t.rBIGBL), icon: eM.ThreadIcon, onClick: () => (0, er.Nw)(n, t) },
                      "thread",
                  )
                : null,
            !f && h
                ? (0, l.jsx)(
                      e5.qv,
                      { label: e2.intl.string(e2.t["39d0Wj"]), icon: eM.ThreadIcon, onClick: () => (0, er.mF)(n, t) },
                      "view-thread",
                  )
                : null,
            E
                ? (0, l.jsx)(
                      e5.qv,
                      {
                          label: I ? e2.intl.string(e2.t["2km5Gf"]) : e2.intl.string(e2.t["lE/PG3"]),
                          icon: I ? e_.StampXIcon : ej.StampIcon,
                          onClick: () => B.A.patchMessageGuildOfficial(n.id, t.id, !I),
                      },
                      "guild-official",
                  )
                : null,
            u
                ? (0, l.jsx)(
                      e5.qv,
                      {
                          label: G ? e2.intl.string(e2.t["1kWJAr"]) : e2.intl.string(e2.t.MFGE51),
                          icon: eT.AnnouncementsIcon,
                          onClick: () => (0, er.Le)(n, t),
                          disabled: G,
                      },
                      "publish",
                  )
                : null,
            r && C
                ? (0, l.jsx)(
                      e5.qv,
                      {
                          label: e2.intl.string(e2.t.oyYWHE),
                          icon: eN.TrashIcon,
                          onClick: (e) => (0, er.RC)(n, t, e),
                          dangerous: !0,
                          separator: !C,
                      },
                      "delete",
                  )
                : null,
            C && r
                ? null
                : (0, l.jsx)(eD.Y, {
                      targetElementRef: _,
                      renderPopout: (e) => {
                          let { updatePosition: i, closePopout: s } = e;
                          return (0, l.jsx)(nl, {
                              channel: n,
                              message: t,
                              canReport: o,
                              onClose: s,
                              updatePosition: i,
                          });
                      },
                      shouldShow: b,
                      onRequestClose: T,
                      position: "left",
                      align: "top",
                      animation: eD.Y.Animation.NONE,
                      children: (e, n) => {
                          let { onClick: t, ...i } = e,
                              { isShown: s } = n;
                          return (0, l.jsx)(
                              e5.qv,
                              {
                                  ref: _,
                                  label: e2.intl.string(e2.t["UKOtz+"]),
                                  icon: ew.MoreHorizontalIcon,
                                  selected: s,
                                  onClick: T,
                                  ...i,
                              },
                              "more",
                          );
                      },
                  }),
        ],
    });
}
function na(e) {
    let { channel: n, message: t } = e,
        i = (0, d.bG)([C.A], () => null != C.A.getMessage(t.id), [t.id]),
        s = null == t.interaction || (null != t.interactionData && (0, eJ.Bl)(t.interactionData));
    return (0, l.jsxs)(l.Fragment, {
        children: [
            !i &&
                s &&
                (0, l.jsx)(
                    e5.qv,
                    { label: e2.intl.string(e2.t["5911Lb"]), icon: eG.RetryIcon, onClick: () => (0, er.Io)(n, t) },
                    "retry",
                ),
            (0, l.jsx)(
                e5.qv,
                { label: e2.intl.string(e2.t.oyYWHE), icon: eN.TrashIcon, onClick: (e) => (0, er.RC)(n, t, e) },
                "delete-usent",
            ),
        ],
    });
}
function nr(e) {
    let { type: n, emoji: t, channel: l, message: i, location: s, isBurst: a = !1 } = e;
    if (null == t) return;
    let r = (0, e$.jq)(t);
    "add" === n
        ? (0, eV.BB)(l.id, i.id, r, s, { burst: a })
        : (0, eV.et)({ channelId: l.id, messageId: i.id, emoji: r, location: s, options: { burst: a } });
}
function no(e, n, t) {
    let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        s = {
            openPopoutType: "message_reaction_emoji_picker",
            ...(i && {
                openPopoutType: "message_super_reaction_emoji_picker",
                page: null != e.getGuildId() ? eo.liQ.GUILD_CHANNEL : eo.liQ.DM_CHANNEL,
                section: (0, e$.sn)(e),
                object: eo.ZSU.EMOJI_REACTION_PICKER_POPOUT,
            }),
        };
    return (0, l.jsx)(ez.C, {
        channel: e,
        closePopout: t,
        onSelectEmoji: (l) => {
            let { emoji: i, willClose: s, isBurst: a } = l;
            (nr({ type: "add", emoji: i, channel: e, message: n, location: eV.qN.MESSAGE_REACTION_PICKER, isBurst: a }),
                s && (a ? eh()(t, 150)() : t()));
        },
        analyticsOverride: s,
        messageId: n.id,
    });
}
let nc = i.memo(function (e) {
    let { channel: n, message: t, isHeader: i, isReply: s } = e,
        r = (0, d.bG)([P.A], () => P.A.isEditing(n.id, t.id), [n.id, t.id]),
        o = (function (e) {
            let { channel: n, message: t } = e;
            return t.state === eo.cmJ.SEND_FAILED ? (0, l.jsx)(na, { channel: n, message: t }) : null;
        })(e),
        c = (function (e) {
            let { message: n } = e;
            return n.state !== eo.cmJ.SEND_FAILED ? (0, l.jsx)(ns, { ...e }) : null;
        })(e);
    return r || (null == o && null == c)
        ? null
        : (0, l.jsx)("div", {
              className: a()(e.className, { [ne.kL]: !0, [ne.gN]: i, [ne.nK]: s }),
              onClick: nt,
              onContextMenu: nt,
              role: "group",
              "aria-label": e2.intl.string(e2.t.Lv7LxN),
              children: (0, l.jsxs)(e5.Ay, { className: e.innerClassName, children: [o, c] }),
          });
});
var nu = t(13673),
    nd = t(549587),
    ng = t(776579),
    nm = t(54391);
let nA = i.memo(function (e) {
        let {
                message: n,
                channel: t,
                compact: s = !1,
                groupId: a,
                isGroupStart: r,
                usernameProfile: o,
                avatarProfile: c,
                setPopout: u,
                author: d,
                repliedMessage: g,
                roleIcon: m,
            } = e,
            A = (0, F.r4)(n.author.id, t.id),
            p = (0, F.m)(n, t, o, u),
            f = (0, F.Jo)(c, u),
            h = i.useCallback(() => {
                u({ usernameProfile: !1, avatarProfile: !1, referencedUsernameProfile: !1 });
            }, [u]);
        return (0, l.jsx)(nd.Ay, {
            guildId: t.guild_id,
            message: n,
            channel: t,
            repliedMessage: g,
            author: d,
            compact: s,
            subscribeToGroupId: a,
            showTimestampOnHover: !r && s && n.type !== eo.lAJ.REPLY,
            renderPopout: nm.A,
            showAvatarPopout: c,
            showUsernamePopout: o,
            onClickAvatar: f,
            onClickUsername: p,
            onContextMenu: A,
            onPopoutRequestClose: h,
            roleIcon: m,
        });
    }),
    np = i.memo(ng.A);
function nf(e) {
    let {
            messageProps: n,
            setPopout: t,
            messagePopouts: i,
            replyReference: s,
            author: a,
            repliedMessage: r,
            roleIcon: o,
        } = e,
        { message: c, compact: u, channel: d, groupId: g } = n,
        { usernameProfile: m, avatarProfile: A } = i;
    if ((0, D.A)(c)) return null;
    let p = c.id === g;
    return p || u || null != s
        ? (0, l.jsx)(nA, {
              message: c,
              channel: d,
              compact: u,
              subscribeToGroupId: g,
              isGroupStart: p,
              groupId: g,
              setPopout: t,
              usernameProfile: m,
              avatarProfile: A,
              author: a,
              repliedMessage: r,
              roleIcon: o,
          })
        : (0, l.jsx)(np, {
              compact: !0,
              timestamp: c.timestamp,
              isInline: !1,
              id: (0, L.xl)(c),
              isVisibleOnlyOnHover: !0,
              cozyAlt: !0,
          });
}
var nh = t(91624),
    ny = t(127258),
    nE = t(168186),
    nI = t(994500),
    nC = t(267508),
    nb = t(826059),
    nv = t(387408),
    nk = t(942075),
    nS = t(747407),
    nR = t(808829),
    nM = t(552691),
    nx = t(779014),
    nP = t(448368),
    n_ = t(448767),
    nj = t(354777);
function nT(e) {
    let { message: n, options: t } = e;
    return (0, ed.A)(n, t).content;
}
let nN = i.memo(function (e) {
    let {
            baseMessage: n,
            referencedMessage: t,
            channel: s,
            compact: a = !1,
            referencedUsernameProfile: r,
            referencedAvatarProfile: o,
            setPopout: c,
            isReplySpineClickable: u,
            showReplySpine: g,
        } = e,
        m = t.state === k.a.LOADED ? t.message : void 0,
        A = (0, w.X4)(m),
        p = (0, w.d8)(m?.actor, s).nick,
        f = (0, b.S)((n.editedTimestamp ?? n.timestamp).valueOf()),
        h = i.useMemo(() => {
            if (null == m) return null;
            let e = (0, nv.A)(m);
            if (e.type === eo.lAJ.USER_JOIN)
                return e.author.bot
                    ? nx.A.getSystemMessageAppAdded(null != A ? A.nick : e.author.username, null != e.actor ? p : null)
                    : (0, nb.$)(
                          e2.intl.formatToParts(nx.A.getSystemMessageUserJoin(e.id), {
                              username: null != A ? A.nick : e.author.username,
                              usernameHook: (e) => e,
                          }),
                      );
            if (e.type === eo.lAJ.ROLE_SUBSCRIPTION_PURCHASE)
                return (0, nb.$)(
                    (0, nk.WC)({
                        username: null != A ? A.nick : e.author.username,
                        guildId: s?.guild_id,
                        roleSubscriptionData: e.roleSubscriptionData,
                    }),
                );
            if (e.type === eo.lAJ.GUILD_APPLICATION_PREMIUM_SUBSCRIPTION)
                return (0, nb.$)((0, nR.P)({ application: e?.application, username: A?.nick }));
            if (e.type === eo.lAJ.PRIVATE_CHANNEL_INTEGRATION_ADDED)
                return (0, nb.$)((0, nM.g6)({ application: e?.application, username: A?.nick }));
            if (e.type === eo.lAJ.PRIVATE_CHANNEL_INTEGRATION_REMOVED)
                return (0, nb.$)((0, nM.uk)({ application: e?.application, username: A?.nick }));
            else if (e.type === eo.lAJ.GUILD_SPACE_MESSAGE) return (0, nS.X)(e, s);
            if (
                null != e.content &&
                "" !== e.content &&
                !(function (e) {
                    if (!(0, n_.k5)(e.embeds)) return !1;
                    let { content: n } = (0, nj.b6)(e, { formatInline: !0, allowLinks: !0 });
                    return Array.isArray(n) && 0 === n.length;
                })(e)
            ) {
                let n = e.isFirstMessageInForumPost(s)
                    ? { formatInline: !0, noStyleAndInteraction: !0, allowLinks: !0, allowHeading: !0, allowList: !0 }
                    : { formatInline: !0, allowLinks: !0, allowHeading: f, allowList: f };
                return (0, l.jsx)(nT, { message: e, options: n });
            }
            return null;
        }, [m, A, p, s, f]),
        { isReplyAuthorBlocked: y, isReplyAuthorIgnored: E } = (0, d.cf)(
            [nI.A],
            () => ({
                isReplyAuthorBlocked: null != m && nI.A.isBlockedForMessage(m),
                isReplyAuthorIgnored: null != m && nI.A.isIgnoredForMessage(m),
            }),
            [m],
        ),
        I = (0, F.r4)(m?.author.id, s.id),
        C = (0, F.Ck)(n, t, s),
        v = (0, F.H9)(m, s, r, c),
        S = (0, F.Ge)(o, c),
        R = i.useCallback(() => {
            c({ referencedUsernameProfile: !1, referencedAvatarProfile: !1 });
        }, [c]),
        M = (0, w.X4)(n);
    return (0, l.jsx)(nP.A, {
        repliedAuthor: A,
        baseMessage: n,
        channel: s,
        baseAuthor: M,
        referencedMessage: t,
        content: h,
        compact: a,
        isReplyAuthorBlocked: y,
        isReplyAuthorIgnored: E,
        showAvatarPopout: o,
        showUsernamePopout: r,
        renderPopout: nm.A,
        onClickAvatar: S,
        onClickUsername: v,
        onClickReply: C,
        onContextMenu: I,
        onPopoutRequestClose: R,
        isReplySpineClickable: u,
        showReplySpine: g,
    });
});
function nD(e) {
    let {
        message: n,
        channel: t,
        compact: i,
        setPopout: s,
        referencedUsernameProfile: a,
        referencedAvatarProfile: r,
        replyReference: o,
        replyMessage: c,
        isReplySpineClickable: u,
        showReplySpine: d = !0,
    } = e;
    return (
        null != o &&
        (0, l.jsx)(nN, {
            baseMessage: n,
            replyReference: o,
            referencedMessage: c,
            channel: t,
            compact: i,
            setPopout: s,
            referencedUsernameProfile: a,
            referencedAvatarProfile: r,
            isReplySpineClickable: u,
            showReplySpine: d,
        })
    );
}
let nw = i.memo(function (e) {
    let {
            message: n,
            channel: t,
            compact: s = !1,
            interactionUsernameProfile: a,
            interactionAvatarProfile: r,
            interactionData: o,
            referencedUsernameProfile: c,
            referencedAvatarProfile: u,
            setPopout: g,
        } = e,
        { isInteractionUserBlocked: m, isInteractionUserIgnored: A } = (0, d.cf)(
            [nI.A],
            () => ({
                isInteractionUserBlocked: nI.A.isBlockedForMessage(n),
                isInteractionUserIgnored: nI.A.isIgnoredForMessage(n),
            }),
            [n],
        ),
        p = (0, d.bG)([k.A], () => k.A.getMessageByReference(n?.messageReference)),
        f = (0, F.r4)(n.interaction?.user.id, t.id),
        h = (0, F.T0)(n.interaction, t, a, g),
        y = (0, F.Yq)(r, g),
        E = (0, nE.Am)(n),
        I = E?.type === ny.G.APPLICATION_COMMAND ? E.target_user?.id : void 0,
        C = (0, F.r4)(I, t.id),
        b = (0, F.I)(I, t, c, g),
        v = (0, F.Ge)(u, g),
        S = (0, F.U_)(o, g),
        R = i.useCallback(() => {
            g({
                interactionUsernameProfile: !1,
                interactionAvatarProfile: !1,
                interactionData: !1,
                referencedUsernameProfile: !1,
                referencedAvatarProfile: !1,
            });
        }, [g]),
        M = i.useCallback(
            () =>
                nD({
                    message: n,
                    channel: t,
                    compact: s,
                    setPopout: g,
                    referencedAvatarProfile: u,
                    referencedUsernameProfile: c,
                    replyReference: n.messageReference,
                    replyMessage: p,
                    isReplySpineClickable: !1,
                    showReplySpine: !1,
                }),
            [t, s, n, u, p, c, g],
        );
    return (0, l.jsx)(nC.A, {
        message: n,
        channel: t,
        compact: s,
        isInteractionUserBlocked: m,
        isInteractionUserIgnored: A,
        showAvatarPopout: r,
        showUsernamePopout: a,
        showDataPopout: o,
        showTargetAvatarPopout: u,
        showTargetUsernamePopout: c,
        onClickAvatar: y,
        onClickUsername: h,
        onClickCommand: S,
        onUserContextMenu: f,
        onClickTargetAvatar: v,
        onClickTargetUsername: b,
        onTargetUserContextMenu: C,
        onPopoutRequestClose: R,
        renderTargetMessage: M,
    });
});
var nG = t(842787),
    nO = t(381941);
function nL(e, n, t) {
    return e.getElementById((0, N.j)(n, t));
}
function nU(e) {
    let {
        id: n,
        message: t,
        message: { messageReference: i },
        compact: s = !1,
        className: r,
    } = e;
    o()(t.type === eo.lAJ.THREAD_STARTER_MESSAGE, "Message must be a thread starter message");
    let { ...u } = (0, c.rm)(e.id ?? ""),
        g = (0, d.bG)([k.A], () => k.A.getMessageByReference(i)),
        { popouts: m, setPopout: A } = (0, eu.A)(t.id, nO.Fd),
        p = (0, w.Ay)(t),
        f = (0, L.fF)(t),
        h = (0, L.ZD)(t);
    if (null != g)
        switch (g.state) {
            case k.a.LOADED:
                return (0, l.jsx)(nF, {
                    ...e,
                    viewingChannelId: t.channel_id,
                    message: g.message,
                    groupId: g.message.id,
                });
            case k.a.NOT_LOADED:
            case k.a.DELETED:
        }
    return (0, l.jsx)(O.A, {
        ...u,
        id: n,
        compact: s,
        className: a()(r, { [nu.iU]: !0, [nu.HJ]: !s, [nu.H4]: !0, [nu._A]: !0 }),
        childrenHeader: nf({ messageProps: e, setPopout: A, messagePopouts: m, replyReference: i, author: p }),
        childrenSystemMessage: (0, nG.A)(e),
        childrenMessageContent: null,
        "aria-labelledby": f,
        "aria-describedby": h,
        hasThread: !1,
        author: p,
    });
}
function nF(e) {
    let {
            id: n,
            message: t,
            message: { id: s, channel_id: r },
            channel: { guild_id: o },
            compact: u = !1,
            className: g,
            groupId: p,
            viewingChannelId: f,
        } = e,
        h = t.type === eo.lAJ.REPLY ? t.messageReference : void 0,
        { onFocus: y, ...E } = (0, c.rm)(e.id ?? ""),
        { isFocused: I, handleFocus: C, handleBlur: v } = (0, F.G8)(y),
        { popouts: x, selected: P, setPopout: _ } = (0, eu.A)(t.id, nO.Fd),
        j = M.hD.useSetting(),
        N = M.rs.useSetting(),
        G = (0, d.bG)([k.A], () => k.A.getMessageByReference(h)),
        U = (0, b.S)((t.editedTimestamp ?? t.timestamp).valueOf()),
        {
            handleMouseEnter: B,
            handleMouseLeave: K,
            isHovered: J,
        } = (0, F.yp)({ groupId: p, message: t, defaultValue: P }),
        q = (0, d.bG)([A.Ay], () => A.Ay.keyboardModeEnabled),
        V = P || (q && I),
        $ = V || J,
        {
            content: z,
            hasSpoilerEmbeds: W,
            hasBailedAst: Y,
        } = (0, ed.A)(t, {
            hideSimpleEmbedContent: j && N,
            allowList: U,
            allowHeading: U,
            allowLinks: !0,
            previewLinkTarget: !0,
            viewingChannelId: f,
        }),
        X = ec(s, r, q),
        Z = (0, w.Ay)(t),
        Q = (0, L.fF)(t, p),
        ee = (0, L.ZD)(t),
        en = (0, l.jsx)(H.x, { value: $, children: (0, nh.Ay)(e, z, !1) }),
        et = i.useCallback(() => (0, R.uh)(o, r, s), [o, r, s]),
        el = (0, S.Xx)({ guildId: o, roleId: Z.iconRoleId });
    return (0, l.jsxs)("div", {
        className: nu.m5,
        children: [
            (0, l.jsx)(m.D, {
                className: nu.lA,
                onClick: et,
                "aria-label": e2.intl.string(e2.t.k5WiPf),
                children: e2.intl.string(e2.t.k5WiPf),
            }),
            (0, l.jsx)(O.A, {
                ...E,
                id: n,
                compact: u,
                className: a()(g, {
                    [nu.iU]: !0,
                    [nu.HJ]: !u,
                    [nu.mK]: t.mentioned,
                    [nu.M1]: (0, T.ec)(t),
                    [nu.H4]: (0, D.A)(t),
                    [nu._A]: t.id === p || t.type === eo.lAJ.REPLY,
                    [nu.wH]: V,
                }),
                zalgo: !0,
                onKeyDown: X,
                onFocus: C,
                onBlur: v,
                childrenRepliedMessage:
                    t.type === eo.lAJ.REPLY &&
                    nD({
                        ...e,
                        setPopout: _,
                        referencedUsernameProfile: x.referencedUsernameProfile,
                        referencedAvatarProfile: x.referencedAvatarProfile,
                        replyReference: h,
                        replyMessage: G,
                        isReplySpineClickable: !0,
                    }),
                childrenHeader: nf({
                    messageProps: e,
                    setPopout: _,
                    messagePopouts: x,
                    replyReference: h,
                    author: Z,
                    repliedMessage: G,
                    roleIcon: el,
                }),
                childrenAccessories: (0, em.A)({
                    channelMessageProps: e,
                    hasSpoilerEmbeds: W,
                    hasBailedAst: Y,
                    isInteracting: $,
                    renderThreadAccessory: !1,
                    renderSuppressEmbeds: !1,
                    renderReactions: !1,
                    disableComponentInteractivity: !0,
                    allowFullScreen: !0,
                }),
                childrenSystemMessage: (0, nG.A)(e),
                childrenMessageContent: en,
                onMouseMove: B,
                onMouseLeave: K,
                "aria-labelledby": Q,
                "aria-describedby": ee,
                hasThread: !1,
                author: Z,
            }),
        ],
    });
}
let nH = i.memo(function (e) {
    let n,
        t,
        {
            id: s,
            message: r,
            message: { id: m },
            channel: R,
            channel: { id: N },
            compact: B = !1,
            className: K,
            flashKey: J,
            groupId: q,
            renderContentOnly: V,
            hideInviteEmbedBanner: $,
            hideActivityInvite: z,
        } = e;
    o()(r.type !== eo.lAJ.THREAD_STARTER_MESSAGE, "Message must not be a thread starter message");
    let W = eo.sl8.has(r.type) ? r.messageReference : void 0,
        { onFocus: Y, ...X } = (0, c.rm)(e.id ?? ""),
        Z = M.hD.useSetting(),
        Q = M.rs.useSetting(),
        ee = (0, d.bG)([k.A], () => k.A.getMessageByReference(W)),
        { popouts: en, selected: et, setPopout: el } = (0, eu.A)(r.id, nO.Fd),
        ei = (0, F.VL)(r, R, el),
        es = (0, F.ri)(r, R),
        {
            handleMouseEnter: ea,
            handleMouseLeave: er,
            hasHovered: ef,
            isHovered: eh,
        } = (0, F.yp)({ groupId: q, message: r, defaultValue: et }),
        { isFocused: ey, hasFocused: eE, handleFocus: eI, handleBlur: eC } = (0, F.G8)(Y),
        eb = i.useCallback(
            (e) => {
                (eI(e), ea(e));
            },
            [eI, ea],
        ),
        ev = i.useCallback(
            (e) => {
                (eC(e), er());
            },
            [eC, er],
        ),
        ek = (0, d.bG)([P.A], () => P.A.isEditing(N, m), [N, m]),
        eS = (0, p.sC)(r, R),
        eR = !ek && null != eS,
        eM = (0, d.bG)([A.Ay], () => A.Ay.keyboardModeEnabled),
        ex = et || ek || (eM && ey),
        eP = ex || eh,
        e_ = (0, d.bG)(
            [x.A],
            () => r.hasFlag(eo.pr7.HAS_THREAD) && x.A.getChannel(_.default.castMessageIdAsChannelId(r.id)),
        ),
        ej = r.isFirstMessageInForumPost(R),
        eT = (0, b.S)((r.editedTimestamp ?? r.timestamp).valueOf()),
        {
            content: eN,
            hasSpoilerEmbeds: eD,
            hasBailedAst: ew,
        } = (0, ed.A)(r, {
            hideSimpleEmbedContent: Z && Q,
            allowList: ej || eT,
            allowHeading: ej || eT,
            allowLinks: !0,
            previewLinkTarget: !0,
        }),
        eG = ec(m, N, eM),
        eO = (0, w.Ay)(r),
        eL = (0, d.bG)([v.A], () => v.A.getPendingReply(N)),
        eU =
            ((n = i.useRef(J)),
            i.useEffect(() => {
                n.current = J ?? n.current;
            }),
            J ?? n.current),
        eF = (0, S.Xx)({ guildId: R.guild_id, roleId: eO.iconRoleId }),
        eH = (function (e, n) {
            let { enabled: t } = y.LX.useConfig({ location: "useMessageConversation" });
            return (0, d.bG)(
                [h.A, E.A, I.A],
                () => {
                    if (!t || !I.A.isHighlightingEnabled()) return null;
                    let l = E.A.getConversationForMessage(e, n);
                    return null != l && h.A.hasConversation(e, l) ? h.A.getConversationColor(e, l) : null;
                },
                [e, n, t],
            );
        })(N, m),
        eB = (0, L.fF)(r, q),
        eK = (0, L.ZD)(r),
        eJ = (0, d.bG)([C.A], () => C.A.getMessage(m), [m]),
        eq = (0, j.bW)(R.guild_id, "ChatMessage"),
        eV = (0, U.o)(),
        e$ = (0, eg.A)({ message: r, channel: R, officialMessagesEnabled: eq }),
        ez = i.useRef(window),
        eW = null != eJ;
    ((t = r.type === eo.lAJ.CUSTOM_GIFT ? "" : !ek && eW ? (0, eA.A)(e, eN) : (0, nh.Ay)(e, eN, ek)),
        (t = (0, l.jsx)(H.x, { value: eP, children: t })));
    let eY = r.id === q;
    if (eR && r.messageReference?.type === u.S.FORWARD) return (0, l.jsx)("li", { id: s, "aria-hidden": !0 });
    let eX = (0, l.jsx)(g.vN, {
        offset: { left: 4, right: 4 },
        children: (0, l.jsx)("li", {
            id: s,
            className: nu.Nt,
            "aria-setsize": -1,
            style: null != eH ? { backgroundColor: eH } : void 0,
            children: (0, l.jsx)(O.A, {
                ...X,
                "aria-setsize": -1,
                "aria-roledescription": e2.intl.string(e2.t.BAB0yK),
                "aria-labelledby": eR ? (0, L.CJ)(r) : eB,
                "aria-describedby": eR ? void 0 : eK,
                onFocus: eb,
                onBlur: ev,
                onContextMenu: ei,
                onKeyDown: eG,
                onClick: es,
                compact: B,
                contentOnly: V,
                className: a()(K, {
                    [nu.iU]: !0,
                    [nu.HJ]: !B,
                    [nu.mK]: r.mentioned,
                    [nu.M1]: (0, T.ec)(r),
                    [nu.SH]: r.type === eo.lAJ.NITRO_NOTIFICATION,
                    [nu.Sg]: r.hasFlag(eo.pr7.IS_GUILD_OFFICIAL) && eq && !eV,
                    [nu.H4]: eR || (0, D.A)(r),
                    [nu._A]: !V && (eY || r.type === eo.lAJ.REPLY),
                    [nu.wH]: ex,
                    [nu.$n]: eL?.message.id === r.id,
                    [nu.$w]: r.isCommandType() && r.state === eo.cmJ.SENDING,
                    [nu.DX]: eW,
                }),
                zalgo: !ek,
                childrenRepliedMessage:
                    V || r.type !== eo.lAJ.REPLY
                        ? void 0
                        : nD({
                              ...e,
                              setPopout: el,
                              referencedUsernameProfile: en.referencedUsernameProfile,
                              referencedAvatarProfile: en.referencedAvatarProfile,
                              replyReference: W,
                              replyMessage: ee,
                              isReplySpineClickable: !0,
                          }),
                childrenExecutedCommand: (function (e, n, t) {
                    let { message: i, channel: s, compact: a } = e;
                    return null != i.interaction && "" !== i.interaction.displayName
                        ? (0, l.jsx)(nw, { message: i, channel: s, compact: a, setPopout: n, ...t })
                        : null;
                })(e, el, en),
                childrenHeader:
                    V || eR
                        ? void 0
                        : nf({
                              messageProps: e,
                              setPopout: el,
                              messagePopouts: en,
                              replyReference: W,
                              author: eO,
                              repliedMessage: ee,
                              roleIcon: eF,
                          }),
                childrenAccessories: eR
                    ? void 0
                    : (0, em.A)({
                          channelMessageProps: e,
                          hasSpoilerEmbeds: eD,
                          hasBailedAst: ew,
                          handleContextMenu: ei,
                          isInteracting: eP,
                          isAutomodBlockedMessage: eW,
                          hideInviteEmbedBanner: $,
                          hideActivityInvite: z,
                      }),
                childrenButtons:
                    ef || eE
                        ? (function (e) {
                              let {
                                      setPopout: n,
                                      messagePopouts: { emojiPicker: t, emojiBurstPicker: i, moreUtilities: s },
                                      isFocused: a,
                                      buttonProps: { message: r, channel: o, groupId: c, compact: u = !1 },
                                      messageWindow: d,
                                  } = e,
                                  g = r.state === eo.cmJ.SENDING,
                                  m = r.id === c,
                                  A = (0, ep.Lt)(r.flags, eo.pr7.EPHEMERAL),
                                  p = r.state === eo.cmJ.SEND_FAILED;
                              return g || (A && !p)
                                  ? null
                                  : (0, l.jsx)(nc, {
                                        className: nu.Uo,
                                        innerClassName: nu.Mc,
                                        isHeader: !u && m && !(0, D.A)(r),
                                        isReply: !u && r.type === eo.lAJ.REPLY && null != r.messageReference,
                                        channel: o,
                                        message: r,
                                        messageWindow: d,
                                        setPopout: n,
                                        showEmojiPicker: t,
                                        showEmojiBurstPicker: i,
                                        showMoreUtilities: s,
                                        isFocused: a,
                                    });
                          })({
                              buttonProps: e,
                              setPopout: el,
                              messagePopouts: en,
                              isFocused: eh || ey,
                              messageWindow: ez.current,
                          })
                        : void 0,
                childrenSystemMessage: eR
                    ? (0, l.jsx)(f.ZX, { message: r, source: eS.source, preview: eS.preview, author: eO, compact: B })
                    : (0, nG.A)(e),
                childrenMessageContent: t,
                onMouseMove: ea,
                onMouseLeave: er,
                hasThread: !V && r.hasFlag(eo.pr7.HAS_THREAD) && null != e_,
                isSystemMessage: eR || (0, D.A)(r),
                hasReply: r.type === eo.lAJ.REPLY,
                messageRef: (e) => {
                    ((e$.current = e), (ez.current = e?.ownerDocument?.defaultView ?? window));
                },
                author: eO,
            }),
        }),
    });
    return null != eU
        ? (0, l.jsx)(
              G.A,
              { flashKey: eU, className: a()({ [nu.bB]: !0, [nu._A]: !B && r.id === q }), children: eX },
              `bg-flash-${s}`,
          )
        : eX;
});
