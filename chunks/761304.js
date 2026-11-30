t.d(n, { default: () => nw, c: () => nk });
var i,
    l = t(477900),
    a = t(582128),
    o = t(621466),
    r = t(477782),
    s = t(165862),
    c = t(442433),
    d = t(155718),
    u = t(793574),
    g = t(688810),
    A = t(50268),
    m = t(373963),
    f = t(115184),
    p = t(777933),
    y = t(826308),
    h = t(337358),
    I = t(180662);
t(321073);
var E = t(855986),
    _ = t(46653),
    b = (((i = {})[(i.END_EARLY = 0)] = "END_EARLY"), i);
let S = [];
var x = t(792996);
let j = {
    [b.END_EARLY]: (e) =>
        (0, l.jsx)(r.Dr, {
            id: "end-poll-early",
            label: x.intl.string(x.t.grdwwt),
            icon: h.ClockXIcon,
            leadingAccessory: { type: "icon", icon: h.ClockXIcon },
            action: () => {
                I.A.endPollEarly({ channelId: e.channel_id, messageId: e.id });
            },
            iconProps: { color: "currentColor" },
        }),
};
var M = t(173500),
    D = t(129230),
    v = t(858899),
    C = t(834730),
    T = t(231483),
    G = t(627794),
    L = t(928348),
    R = t(850216),
    N = t(364806),
    O = t(979816),
    w = t(204300),
    k = t(264349),
    P = t(727419),
    U = t(652215),
    B = t(890634),
    X = t(654502);
let F = B.uh.KEYWORD;
var H = t(880457),
    K = t(503698),
    q = t.n(K),
    z = t(844222),
    V = t(460905),
    J = t(217306),
    W = t(822123),
    Z = t(649963),
    $ = t(815807),
    Y = t(834942),
    Q = t(576705);
let ee = (e) => {
    let n = e.getGuildId();
    return (
        ((null != n && Y.A.canChatInGuild(n) && Q.A.can(U.xBc.ADD_REACTIONS, e)) || e.isPrivate()) && !e.isSystemDM()
    );
};
var en = t(406704),
    et = t(253932),
    ei = t(486020),
    el = t(188567),
    ea = t(690521),
    eo = t(307731),
    er = t(482496);
function es(e) {
    let { emoji: n, reducedMotionEnabled: t, className: i = "", isFocused: a = !1 } = e;
    return (0, l.jsx)("img", {
        className: q()(i, er.Z),
        src:
            null != n.id
                ? ei.Ay.getEmojiURL({ id: n.id, animated: n.animated && (!t || a), size: 18 })
                : ea.Ay.getURL(n.optionallyDiverseSequence ?? ""),
        alt: "",
    });
}
var ec = t(290136),
    ed = t(519222),
    eu = t(345254),
    eg = t(624479),
    eA = t(257249),
    em = t(383233),
    ef = t(957565),
    ep = t(483768),
    ey = t(885574),
    eh = t(473935),
    eI = t(173936),
    eE = t(93688),
    e_ = t(509434),
    eb = t(975807),
    eS = t(22231),
    ex = t(138399),
    ej = t(697470),
    eM = t(253925),
    eD = t(843626),
    ev = t(427209);
t(938796);
var eC = t(665260),
    eT = t(563119),
    eG = t(581925),
    eL = t(521427),
    eR = t(20883),
    eN = t(979766),
    eO = t(866665),
    ew = t(816426);
let ek = ["slight_smile", "frowning", "smile", "stuck_out_tongue", "wink"];
function eP(e) {
    let { emoji: n, isFocused: t } = e,
        { animated: i, src: a, surrogates: o } = n;
    return (
        null == a && null != n.id
            ? (a = ei.Ay.getEmojiURL({ id: n.id, animated: !!i, size: 20 }))
            : null == a && (a = ea.Ay.getURL(o)),
        (0, l.jsx)(eO.m, {
            text: (0, ea.N)(n),
            hideOnClick: !0,
            spacing: 16,
            forceOpen: t,
            children: (0, l.jsx)("div", {
                "aria-label": x.intl.formatToPlainString(x.t["/iYSo6"], { emojiName: n.name }),
                className: q()(ew.x6, { [ew.in]: t }),
                children:
                    null == a || "" === a.trim()
                        ? (0, l.jsx)("span", { className: q()("emoji", "emoji-text", ew.Kk), children: o })
                        : (0, l.jsx)("img", { className: ew.Kk, src: a, alt: "" }),
            }),
        })
    );
}
var eU = t(192308),
    eB = t(969632),
    eX = t(997571),
    eF = t(157559),
    eH = t(769297);
function eK(e) {
    let { emoji: n, reducedMotionEnabled: t, className: i = "", isFocused: a = !1 } = e;
    return (0, l.jsx)("img", {
        className: i,
        src:
            null != n.id
                ? ei.Ay.getEmojiURL({ id: n.id, animated: n.animated && (!t || a), size: 18 })
                : ea.Ay.getURL(n.name ?? ""),
        alt: "",
    });
}
var eq = t(110384),
    ez = t(973196),
    eV = t(517997),
    eJ = t(554146),
    eW = t(111159),
    eZ = t(138134),
    e$ = t(964486),
    eY = t(865116),
    eQ = t(263775),
    e0 = t(928658),
    e1 = t(400528),
    e8 = t(374710),
    e6 = t(715757),
    e5 = t(967198),
    e7 = t(287809),
    e3 = t(628691),
    e9 = t(49999),
    e2 = t(964079),
    e4 = t(663417),
    ne = t(965407),
    nn = t(249700),
    nt = t(556112),
    ni = t(54570),
    nl = t(8880),
    na = t(163328),
    no = t(620632),
    nr = t(152367),
    ns = t(37646),
    nc = t(73153),
    nd = t(147087),
    nu = t(773669),
    ng = t(132183);
let nA = new Map();
var nm = t(534890),
    nf = t(181041),
    np = t(828488),
    ny = t(485845),
    nh = t(778712),
    nI = t(803306),
    nE = t(966327),
    n_ = t(597929),
    nb = t(682163),
    nS = t(100663),
    nx = t(260509),
    nj = t(619019),
    nM = t(734057),
    nD = t(71393),
    nv = t(87221),
    nC = t(930125),
    nT = t(282108),
    nG = t(32880),
    nL = t(803316),
    nR = t(889558),
    nN = t(953584),
    nO = t(273185);
function nw(e) {
    let n,
        t,
        i,
        a,
        {
            channel: r,
            message: s,
            target: d,
            mediaItem: A,
            shouldHideMediaOptions: m,
            onSelect: f,
            onHeightUpdate: p,
        } = e,
        { analyticsLocations: y } = (0, g.Ay)([u.A.MESSAGE_CONTEXT_MENU]),
        h = d,
        I = d.getAttribute("data-type"),
        E = d.getAttribute("data-id"),
        _ = d.getAttribute("data-name");
    if (null != A) t = n = i = A.url;
    else
        for (; (0, o.vq)(h);)
            ((0, o.vq)(h, HTMLImageElement) && null != h.src && (t = h.src),
                h.hasAttribute("data-composite-image") && (t = void 0),
                (0, o.vq)(h, HTMLAnchorElement) &&
                    null != h.href &&
                    ((n = h.href),
                    (a = h.textContent),
                    null == t &&
                        "img" === h.getAttribute("data-role") &&
                        ((t = n),
                        h.hasAttribute("data-safe-src") &&
                            "" !== h.getAttribute("data-safe-src") &&
                            (i = h.getAttribute("data-safe-src")))),
                (h = h.parentElement));
    let b = document.getSelection()?.toString() ?? "";
    return (0, l.jsx)(g.f5, {
        value: y,
        children: nk({
            message: s,
            channel: r,
            mediaItem: A,
            textSelection: b,
            favoriteableType: I,
            favoriteableId: E,
            favoriteableName: _,
            itemHref: n,
            itemSrc: t,
            itemSafeSrc: i,
            itemTextContent: a,
            canReport: !0,
            onHeightUpdate: p,
            onSelect: f,
            onClose: c.Z_,
            navId: "message",
            ariaLabel: x.intl.string(x.t.ChPNkN),
            shouldHideMediaOptions: m,
        }),
    });
}
function nk(e) {
    var n;
    let i,
        o,
        u,
        h,
        I,
        b,
        B,
        K,
        q,
        ei,
        er,
        eO,
        nw,
        nk,
        nP,
        nU,
        nB,
        nX,
        nF,
        nH,
        nK,
        nq,
        nz,
        nV,
        nJ,
        {
            message: nW,
            channel: nZ,
            mediaItem: n$,
            textSelection: nY,
            favoriteableType: nQ,
            favoriteableId: n0,
            favoriteableName: n1,
            itemHref: n8,
            itemSrc: n6,
            itemSafeSrc: n5,
            itemTextContent: n7,
            canReport: n3,
            onHeightUpdate: n9,
            onSelect: n2,
            onClose: n4,
            navId: te,
            ariaLabel: tn,
            shouldHideMediaOptions: tt = !1,
        } = e,
        ti = a.useRef(null);
    (a.useEffect(() => {
        ti.current = Date.now();
    }, []),
        a.useEffect(
            () => () => {
                if (null != ti.current) {
                    let e = Date.now() - ti.current;
                    D.default.track(U.HAw.MESSAGE_MENU_TIME_TO_CLOSE, {
                        time_to_close_ms: e,
                        channel_id: nZ.id,
                        guild_id: nZ.getGuildId() ?? void 0,
                        message_id: nW.id,
                    });
                }
            },
            [nZ, nW],
        ));
    let tl = a.useCallback(() => {
            if (null != ti.current) {
                let e = Date.now() - ti.current;
                D.default.track(U.HAw.MESSAGE_MENU_TIME_TO_SELECT, {
                    time_to_first_click_ms: e,
                    channel_id: nZ.id,
                    guild_id: nZ.getGuildId() ?? void 0,
                    message_id: nW.id,
                });
            }
            n2?.();
        }, [n2, nZ, nW]),
        ta =
            ((i = (0, W.D6)(nZ.guild_id).filter(
                (e) =>
                    !(e.useSpriteSheet && ek.indexOf(e.uniqueName ?? "") >= 0) &&
                    !ea.Ay.isEmojiPremiumLocked({ emoji: e, channel: nZ, intention: eo.EmojiIntention.REACTION }),
            )).length > 4 && (i.length = 4),
            (o = et.jW.useSetting()),
            (u = (0, en.Id)(nZ)),
            (0, E.bG)([Y.A, Q.A], () => o && u && ee(nZ), [nZ, u, o]) &&
            i.length > 0 &&
            nW.type !== U.lAJ.MEDIA_MENTION_MESSAGE
                ? (0, l.jsx)(r.rX, {
                      className: ew.iE,
                      children: i.map((e, n) =>
                          (0, l.jsx)(
                              r.Dr,
                              {
                                  id: `quickreact-${e.id ?? n}`,
                                  render: (n) => {
                                      let { isFocused: t } = n;
                                      return (0, l.jsx)(eP, { emoji: e, isFocused: t });
                                  },
                                  action: () => {
                                      (0, Z.BB)(nZ.id, nW.id, (0, $.jq)(e), Z.qN.MESSAGE_CONTEXT_MENU);
                                  },
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              n,
                          ),
                      ),
                  })
                : null),
        to = (0, m.A)(nY),
        tr = (0, y.A)(nY),
        ts = (function (e, n) {
            let { reducedMotion: t } = a.useContext(z.C),
                i = (0, en.Id)(n),
                o = (0, E.bG)([Y.A, Q.A], () => ee(n) && i && !n.isMediaThread(), [n, i]),
                s = (0, W.D6)(n.getGuildId());
            if (!et.jW.getSetting() || !o) return null;
            let c = s
                .filter(
                    (e) =>
                        !ea.Ay.isEmojiFilteredOrLocked({ emoji: e, channel: n, intention: eo.EmojiIntention.REACTION }),
                )
                .slice(0, 12)
                .map((i, a) =>
                    (0, l.jsx)(
                        r.Dr,
                        {
                            color: "default",
                            id: i.id ?? i.optionallyDiverseSequence ?? i.name,
                            label: `:${i.name}:`,
                            icon: (e) => (0, l.jsx)(es, { ...e, reducedMotionEnabled: t.enabled, emoji: i }),
                            leadingAccessory: {
                                type: "emoji",
                                emojiId: i.id,
                                src: null == i.id ? ea.Ay.getURL(i.optionallyDiverseSequence ?? "") : void 0,
                                animated: i.animated,
                            },
                            action: () => {
                                (0, Z.BB)(n.id, e.id, (0, $.jq)(i), Z.qN.MESSAGE_CONTEXT_MENU);
                            },
                            dontCloseOnActionIfHoldingShiftKey: !0,
                        },
                        a,
                    ),
                );
            return (0, l.jsx)(r.Dr, {
                id: "add-reaction",
                label: x.intl.string(x.t.lfIHs4),
                leadingAccessory: { type: "icon", icon: V.ReactionIcon },
                action: () => {
                    el._.dispatchKeyed(U.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                },
                color: "default",
                children: (0, l.jsxs)(l.Fragment, {
                    children: [
                        c,
                        (0, l.jsx)(r.bX, {}),
                        (0, l.jsx)(r.Dr, {
                            color: "default",
                            id: "other-reactions",
                            label: x.intl.string(x.t["OBCR+p"]),
                            icon: V.ReactionIcon,
                            leadingAccessory: { type: "icon", icon: J.ViewReactionIcon },
                            action: () => {
                                el._.dispatchKeyed(U.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                            },
                        }),
                    ],
                }),
            });
        })(nW, nZ),
        tc =
            ((h = (0, E.bG)([_.default], () => _.default.getId())),
            (I = (0, en.Id)(nZ)),
            (b = (0, en.s5)(nZ)),
            (0, ej.A)(nW, h) && I && !b
                ? (0, l.jsx)(r.Dr, {
                      id: "edit",
                      label: x.intl.string(x.t.fsBWmS),
                      action: () => ex.A.startEditMessageRecord(nZ.id, nW),
                      leadingAccessory: { type: "icon", icon: eS.PencilIcon },
                      icon: eS.PencilIcon,
                  })
                : null),
        td =
            ((B = (0, eV.u)(nZ, nW)),
            (K = (0, ez.A)()),
            !B || K
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reply",
                      label: x.intl.string(x.t["5IEsGx"]),
                      leadingAccessory: { type: "icon", icon: eq.ArrowAngleLeftUpIcon },
                      icon: eq.ArrowAngleLeftUpIcon,
                      action: (e) => {
                          (0, ed.$b)(nZ, nW, e);
                      },
                  })),
        tu = (0, eD.m)(nW)
            ? (0, l.jsx)(r.Dr, {
                  id: "forward",
                  label: x.intl.string(x.t.I3ltXO),
                  leadingAccessory: { type: "icon", icon: ev.A },
                  icon: ev.A,
                  action: () => {
                      (0, ed.Z4)(nZ, nW);
                  },
              })
            : null,
        tg = (0, en.n)(nZ, nW)
            ? (0, l.jsx)(r.Dr, {
                  id: "thread",
                  label: x.intl.string(x.t.rBIGBL),
                  leadingAccessory: { type: "icon", icon: na.ThreadIcon },
                  icon: na.ThreadIcon,
                  action: () => {
                      (0, ed.Nw)(nZ, nW);
                  },
              })
            : null,
        tA = (function (e) {
            if (!ef.p5) return null;
            let n = e.getContentMessage(),
                t = (0, em._c)(n) ? (0, eA.kC)(n.components) : n.content;
            return null == t || 0 === t.length
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "copy-text",
                      label: x.intl.string(x.t.JrGD7E),
                      leadingAccessory: { type: "icon", icon: eg.CopyIcon },
                      icon: eg.CopyIcon,
                      action: () => {
                          (0, ef.C)(t);
                      },
                  });
        })(nW),
        tm = (function (e) {
            let n,
                {
                    handleTranslate: i,
                    handleRevertTranslation: o,
                    isTranslating: s,
                    isTranslated: c,
                } = (function (e) {
                    let [n, t] = a.useState(!1),
                        i = (0, E.bG)([nu.default], () => nu.default.locale);
                    return {
                        handleTranslate: a.useCallback(
                            async (l, a) => {
                                if (n) return;
                                let o = l ?? i;
                                t(!0);
                                let r = a ?? (0, x.getAvailableLocales)().find((e) => e.value === o)?.name ?? o;
                                (nA.has(e.id) || nA.set(e.id, e.content),
                                    (0, v.P0)({
                                        text: x.intl.formatToPlainString(x.t.Znl8Z8, { targetLanguage: r }),
                                        icon: nr.MagicWandIcon,
                                    }));
                                try {
                                    let n = await no.Bo.post({
                                        url: U.Rsh.AI_TRANSLATE,
                                        body: { content: e.content, locale: o },
                                        rejectWithError: (0, no.fT)(),
                                    });
                                    n.body &&
                                        (nc.h.dispatch({
                                            type: "MESSAGE_UPDATE",
                                            message: { id: e.id, channel_id: e.channel_id, content: n.body.content },
                                        }),
                                        (0, v.P0)({
                                            text: x.intl.formatToPlainString(x.t.FtVUqm, { targetLanguage: r }),
                                            variant: "success",
                                        }));
                                } finally {
                                    t(!1);
                                }
                            },
                            [e, n, i],
                        ),
                        handleRevertTranslation: a.useCallback(() => {
                            let n = nA.get(e.id);
                            null != n &&
                                (nc.h.dispatch({
                                    type: "MESSAGE_UPDATE",
                                    message: { id: e.id, channel_id: e.channel_id, content: n },
                                }),
                                nA.delete(e.id));
                        }, [e.id, e.channel_id]),
                        isTranslating: n,
                        isTranslated: nA.has(e.id),
                    };
                })(e),
                d =
                    ((n = (0, x.getAvailableLocales)()),
                    a.useMemo(
                        () =>
                            n.map((e) => {
                                let n;
                                try {
                                    n = t(579832)(`./${e.value}.png`);
                                } catch (e) {
                                    n = t(432706);
                                }
                                return (0, l.jsx)(
                                    r.Dr,
                                    {
                                        id: `translate-${e.value}`,
                                        label: e.name,
                                        icon: () => (0, l.jsx)("img", { alt: "", src: n, className: ng.M }),
                                        leadingAccessory: { type: "image", src: n },
                                        action: () => i(e.value, e.name),
                                        disabled: s,
                                    },
                                    e.value,
                                );
                            }),
                        [i, s, n],
                    )),
                u = (0, nd.b)();
            return null != e.content && "" !== e.content.trim() && u
                ? c
                    ? (0, l.jsx)(r.Dr, {
                          id: "revert-translation",
                          label: x.intl.string(x.t.JC9BXn),
                          leadingAccessory: { type: "icon", icon: ns.LanguageIcon },
                          icon: ns.LanguageIcon,
                          action: o,
                          disabled: s,
                      })
                    : (0, l.jsx)(r.Dr, {
                          id: "translate",
                          label: s ? x.intl.string(x.t.SVKIdU) : x.intl.string(x.t["6epDlR"]),
                          action: () => i(),
                          leadingAccessory: { type: "icon", icon: ns.LanguageIcon },
                          disabled: s,
                          children: d,
                      })
                : null;
        })(nW),
        tf = (0, eN.A)(nW, nZ),
        tp = (0, eL.kn)(nW, nZ, "MessageContextMenu")
            ? (0, eC.Lt)(nW.flags, U.pr7.IS_GUILD_OFFICIAL)
                ? (0, l.jsx)(r.Dr, {
                      id: "guild-official-unset",
                      action: () => {
                          ex.A.patchMessageGuildOfficial(nZ.id, nW.id, !1);
                      },
                      label: x.intl.string(x.t["2km5Gf"]),
                      leadingAccessory: { type: "icon", icon: eT.StampXIcon },
                  })
                : (0, l.jsx)(r.Dr, {
                      id: "guild-official-set",
                      action: () => {
                          ex.A.patchMessageGuildOfficial(nZ.id, nW.id, !0);
                      },
                      label: x.intl.string(x.t["lE/PG3"]),
                      leadingAccessory: { type: "icon", icon: eG.StampIcon },
                  })
            : null,
        ty = (0, H.A)(nW, nZ),
        th = (0, M.A)({
            commandType: d.kc.MESSAGE,
            commandTargetId: nW.id,
            channel: nZ,
            guildId: void 0,
            onHeightUpdate: n9,
            showIcon: !0,
        }),
        tI =
            nW.state !== U.cmJ.SEND_FAILED
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "resend",
                      label: x.intl.string(x.t.lXHojr),
                      leadingAccessory: { type: "icon", icon: e4.RefreshIcon },
                      action: () => (0, nn.A)(nZ, nW, void 0, ne.A.getOptions(nW.id)),
                  }),
        tE = (0, eR.A)(nW, nZ),
        t_ =
            null != (q = nZ.getGuildId()) &&
            nW.type === U.lAJ.USER_JOIN &&
            Q.A.canWithPartialContext(U.xBc.MANAGE_GUILD, { guildId: q })
                ? (0, l.jsx)(r.Dr, {
                      id: "configure",
                      label: x.intl.string(x.t.NpHUi1),
                      leadingAccessory: { type: "icon", icon: ec.CircleQuestionIcon },
                      icon: ec.CircleQuestionIcon,
                      action: () => (0, ed.vc)(nZ),
                  })
                : null,
        tb = (0, eu.A)(nW, nZ),
        tS =
            ((ei = (0, np.WU)(nZ.getGuildId(), "message_context_menu")),
            (er = (0, E.bG)([nf.A], () => nf.A.getConversationForMessage(nZ.id, nW.id) ?? null, [nZ.id, nW.id])),
            (eO = a.useCallback(() => {
                null != er &&
                    (console.log("[ConversationHighlighting]", nf.A.getConversation(nZ.id, er)),
                    window.open(`https://yap-time.vibeyard.tools/?conversation=${er}`, "_blank"));
            }, [nZ.id, er])),
            ei && null != er
                ? (0, l.jsx)(r.Dr, {
                      id: "view-conversation",
                      label: "View Conversation",
                      leadingAccessory: { type: "icon", icon: nm.ChatIcon },
                      icon: nm.ChatIcon,
                      action: eO,
                  })
                : null),
        tx =
            ((nw = (0, E.bG)([nl.A], () => nl.A.isSpeakingMessage(nZ.id, nW.id), [nZ, nW])),
            "" === nW.content
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "tts",
                      label: nw ? x.intl.string(x.t.CJ30BP) : x.intl.string(x.t.yGLjXF),
                      leadingAccessory: { type: "icon", icon: nt.ChatSpeakIcon },
                      icon: nt.ChatSpeakIcon,
                      action: () => (nw ? (0, ni.pr)() : (0, ni.kP)(nZ, nW)),
                  })),
        tj =
            null == nW.reactions || 0 === nW.reactions.length || (nW.isPoll() && !(0, eB.Gh)(nW))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reactions",
                      label: x.intl.string(x.t.wikODq),
                      leadingAccessory: { type: "icon", icon: J.ViewReactionIcon },
                      icon: J.ViewReactionIcon,
                      action: () =>
                          (0, eU.mM)(async () => {
                              let { default: e } = await Promise.all([t.e(569080), t.e(998186)]).then(
                                  t.bind(t, 112753),
                              );
                              return (n) => (0, l.jsx)(e, { ...n, message: nW });
                          }),
                  }),
        tM =
            0 ===
            (nk = (function (e) {
                let n = (0, E.bG)([_.default], () => _.default.getId()),
                    { poll: t } = e;
                if (!e.isPoll() || null == t) return S;
                let i = [];
                return (t.expiry.isSameOrBefore(Date.now()) || e.author.id !== n || i.push(0), i);
            })(nW)).length
                ? null
                : (0, l.jsx)(l.Fragment, { children: nk.map((e) => j[e](nW)) }),
        tD = (function (e) {
            let { analyticsLocations: n } = (0, g.Ay)(),
                t = e.interactionMetadata?.authorizing_integration_owners[ny.b.USER_INSTALL],
                i = e.interactionMetadata?.authorizing_integration_owners[ny.b.GUILD_INSTALL],
                o = e.interactionMetadata?.user.id,
                s = (0, E.bG)([e7.default], () => e7.default.getUser(t)),
                c = (0, E.bG)([nD.A], () => nD.A.getGuild(i)),
                d = nM.A.getChannel(e.channel_id),
                u = d?.getGuildId(),
                A = (0, E.bG)([e7.default], () => e7.default.getUser(o));
            if (
                (a.useEffect(() => {
                    null == s && null != t && (0, nI.wz)(t);
                }, [s, t]),
                !(0, n_._)(e))
            )
                return null;
            null == A && (A = new nj.A(e.interactionMetadata?.user));
            let m = null;
            if (null != c) {
                let n = (0, nx.Iv)(c, 18, !0);
                m = (0, l.jsx)(r.Dr, {
                    disabled: !0,
                    iconLeft: () => (0, l.jsx)(nb.Ay, { guild: c, size: nb.Ay.Sizes.MINI }),
                    leadingAccessory: null != n ? { type: "image", src: n } : void 0,
                    id: "integration-owner",
                    label: c.name,
                    subtext: x.intl.formatToPlainString(x.t.ShLXXB, { application: e.author.username }),
                });
            } else
                null != s &&
                    (m = (0, l.jsx)(r.Dr, {
                        action: () =>
                            (0, nS.openUserProfileModal)({
                                userId: s.id,
                                guildId: u,
                                channelId: e.channel_id,
                                sourceAnalyticsLocations: n,
                            }),
                        leadingAccessory: { type: "avatar", src: s.getAvatarURL(u, 18) },
                        id: "integration-owner",
                        label: s.username,
                        iconLeft: () => (0, l.jsx)(nE.A, { user: s, size: nh._3.SIZE_20 }),
                        subtext: x.intl.formatToPlainString(x.t.ShLXXB, { application: e.author.username }),
                    }));
            return (0, l.jsxs)(r.Dr, {
                id: "view-interaction-info",
                label: x.intl.string(x.t.Rjezbz),
                leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                children: [
                    m,
                    null != A
                        ? (0, l.jsx)(r.Dr, {
                              action: () =>
                                  (0, nS.openUserProfileModal)({
                                      userId: A.id,
                                      guildId: u,
                                      channelId: e.channel_id,
                                      sourceAnalyticsLocations: n,
                                  }),
                              leadingAccessory: { type: "avatar", src: A.getAvatarURL(u, 18) },
                              iconLeft: () => (0, l.jsx)(nE.A, { user: A, size: nh._3.SIZE_20 }),
                              id: "interaction-user",
                              label: A.username,
                              subtext: x.intl.string(x.t["04gxNg"]),
                          })
                        : null,
                ],
            });
        })(nW),
        tv = (function (e, n) {
            let { reducedMotion: t } = a.useContext(z.C),
                i = (0, en.Id)(n),
                o = (0, E.bG)([Q.A], () => Q.A.can(U.xBc.MANAGE_MESSAGES, n) && i, [n, i]),
                s = e.reactions.reduce(
                    (e, n) =>
                        n.count_details?.vote != null ||
                        null != e.find((e) => (null != e.id && e.id === n.emoji.id) || e.name === n.emoji.name)
                            ? e
                            : [...e, n.emoji],
                    [],
                );
            return !o || null == e.reactions || 0 === e.reactions.length || (e.isPoll() && !(0, eB.Gh)(e))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-emoji-reactions",
                      label: x.intl.string(x.t["zx/e4P"]),
                      leadingAccessory: { type: "icon", icon: eH.RemoveReactionIcon },
                      color: "danger",
                      children: s.map((i) =>
                          (0, l.jsx)(
                              r.Dr,
                              {
                                  id: `remove-emoji-reactions-${i.name ?? i.id}`,
                                  label: (0, $.b3)(i),
                                  action: (t) => {
                                      t.shiftKey
                                          ? (0, Z.Jf)(n.id, e.id, i)
                                          : eF.A.show({
                                                title: x.intl.string(x.t["73GqTz"]),
                                                body: x.intl.string(x.t.dmy5bn),
                                                confirmText: x.intl.string(x.t.p89ACt),
                                                confirmVariant: "critical-primary",
                                                cancelText: x.intl.string(x.t.gm1Vej),
                                                onConfirm: () => {
                                                    (0, Z.Jf)(n.id, e.id, i);
                                                },
                                            });
                                  },
                                  leadingAccessory: {
                                      type: "emoji",
                                      emojiId: i.id,
                                      src: null == i.id ? ea.Ay.getURL(i.name ?? "") : void 0,
                                      animated: i.animated,
                                  },
                                  icon: (e) => (0, l.jsx)(eK, { ...e, reducedMotionEnabled: t.enabled, emoji: i }),
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              i.name ?? i.id,
                          ),
                      ),
                  });
        })(nW, nZ),
        tC =
            ((nP = (0, en.Id)(nZ)),
            !(0, E.bG)([Q.A], () => Q.A.can(U.xBc.MANAGE_MESSAGES, nZ) && nP, [nZ, nP]) ||
            null == nW.reactions ||
            0 === nW.reactions.length ||
            (nW.isPoll() && !(0, eB.Gh)(nW))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-reactions",
                      label: x.intl.string(x.t.ZbtGBm),
                      leadingAccessory: { type: "icon", icon: eX.ReactionMinusIcon },
                      action: function (e) {
                          e.shiftKey
                              ? (0, Z.Go)(nZ.id, nW.id)
                              : eF.A.show({
                                    title: x.intl.string(x.t.iz3vYX),
                                    body: x.intl.string(x.t.VpjOCo),
                                    confirmText: x.intl.string(x.t.p89ACt),
                                    confirmVariant: "critical-primary",
                                    cancelText: x.intl.string(x.t.gm1Vej),
                                    onConfirm: () => {
                                        (0, Z.Go)(nZ.id, nW.id);
                                    },
                                });
                      },
                      color: "danger",
                  })),
        tT = (0, ep.A)(nW, nZ),
        tG =
            ((nU = (0, E.bG)([e5.A], () => e5.A.getGuildId())),
            (nB = (0, e6.Qo)(nU)),
            (0, e3.ul)(nW)
                ? (0, l.jsx)(r.Dr, {
                      id: "report",
                      label: nB ? x.intl.string(x.t.n5EBAJ) : x.intl.string(x.t.GwbdGe),
                      action: () => (0, e0.V2)(nW, "web_message_context_menu"),
                      icon: nB ? eW.ClydeIcon : eZ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: nB ? eW.ClydeIcon : eZ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tL =
            ((nX = (0, E.bG)([eY.Ay], () => eY.Ay.get("iar_testing"))),
            (nF = (0, E.bG)([e7.default], () => e7.default.getCurrentUser())),
            (0, e3.ul)(nW) && null != nF && nF.isStaff() && nX
                ? (0, l.jsx)(r.Dr, {
                      id: "staff-test-message-report",
                      label: "[STAFF] Test Message Report",
                      action: () => (0, e0.Rj)(nW, "web_message_context_menu"),
                      icon: eZ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: eZ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tR = (function (e) {
            let n = (0, E.bG)([e1.A], () => e1.A.hasReportedMessage(e.channel_id, e.id)),
                t = (0, e8.KB)(e),
                i = t ? [eJ.M.REPORT_TO_MOD_NEW_TAG] : [],
                [a, o] = (0, eQ.kn)(i);
            return ((0, e$.l0)(() => {
                t && o(e9.i.AUTO_DISMISS);
            }),
            t)
                ? (0, l.jsx)(r.Dr, {
                      id: "report-to-mod",
                      label: n ? x.intl.string(e2.default["8wsdng"]) : x.intl.string(e2.default["1D+vqy"]),
                      action: () => {
                          (o(e9.i.USER_DISMISS), (0, e0.dy)(e));
                      },
                      icon: eZ.FlagIcon,
                      disabled: n,
                      leadingAccessory: { type: "icon", icon: eZ.FlagIcon },
                      badge: a === eJ.M.REPORT_TO_MOD_NEW_TAG ? "new" : void 0,
                      color: "danger",
                  })
                : null;
        })(nW),
        tN = (0, eM.A)({ type: nQ, id: n0, name: n1 }),
        tO = (function (e, n) {
            let { perGuildMaxCount: t } = R.i$[F],
                { isLoading: i, saveRule: o, errorMessage: s } = (0, N.S)(),
                { createNewEditingRule: d } = (0, N.U)(),
                [u, g] = a.useState(!1),
                [A, m] = (0, L.H6)(n),
                { rulesByTriggerType: f, updateRule: p } = (0, L.wP)(n),
                y = a.useMemo(() => f[F] ?? [], [f]),
                h = 0 === y.length,
                I = t > y.length && !h;
            if (!a.useMemo(() => (0, O.i_)(n), [n]) || null == e || 0 === e.length || null == n) return null;
            let E = e.split(" "),
                _ = E.length;
            try {
                (0, G.wk)(E, 1e3);
            } catch (e) {
                return null;
            }
            function b() {
                null == e ||
                    (null != n &&
                        ((0, c.Z_)(),
                        P.A.open(n, U.BEX.GUILD_AUTOMOD),
                        setTimeout(() => {
                            d(n, F, { triggerMetadata: { keywordFilter: [e], regexPatterns: [], allowList: [] } });
                        }, 400)));
            }
            let S = (0, l.jsx)(r.Dr, { id: "automod-rules-loading", label: x.intl.string(x.t.ZTNur7) });
            return (
                A ||
                    (S = (0, l.jsxs)(l.Fragment, {
                        children: [
                            h &&
                                (0, l.jsx)(r.Dr, {
                                    id: "add-first-rule",
                                    label: x.intl.string(x.t.f72Zqb),
                                    action: b,
                                    disabled: i,
                                }),
                            y.map((n) => {
                                let t = (0, R.J6)(F).reduce((e, t) => {
                                    let i = n.actions.find((e) => {
                                        let { type: n } = e;
                                        return t === n;
                                    });
                                    if (null == i) return e;
                                    let l = (0, w.x)(t, i);
                                    return e + `, ${l?.headerText}`;
                                }, "");
                                return (0, l.jsx)(
                                    r.iD,
                                    {
                                        id: n.id,
                                        label: n.name,
                                        subtext: (0, l.jsx)(C.E, {
                                            color: "text-muted",
                                            className: X.XX,
                                            variant: "body-xs/normal",
                                            children: t.slice(2),
                                        }),
                                        group: "automod-rule-selection",
                                        checked: !1,
                                        disabled: i,
                                        action: () =>
                                            (async function (n) {
                                                if (null == e || ((0, c.Z_)(), !(await (0, k.Zy)(n.name, e)))) return;
                                                let t = {
                                                    ...n,
                                                    triggerMetadata: {
                                                        ...n.triggerMetadata,
                                                        keywordFilter: [...(n.triggerMetadata?.keywordFilter ?? []), e],
                                                    },
                                                };
                                                (await o(t, y),
                                                    p(t),
                                                    null != s
                                                        ? (0, v.P0)({
                                                              text: x.intl.string(x.t.wH6L0r),
                                                              variant: "critical",
                                                          })
                                                        : (0, v.P0)({
                                                              text: x.intl.string(x.t["0rdYm2"]),
                                                              variant: "success",
                                                          }));
                                            })(n),
                                    },
                                    n.id,
                                );
                            }),
                            I &&
                                (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        (0, l.jsx)(r.bX, {}),
                                        (0, l.jsx)(r.Dr, {
                                            id: "add-another-rule",
                                            label: x.intl.string(x.t["0K5jDE"]),
                                            action: b,
                                            disabled: i,
                                        }),
                                    ],
                                }),
                        ],
                    })),
                (0, l.jsx)(r.Dr, {
                    id: "guild-automod-add-selection",
                    label: x.intl.formatToPlainString(x.t.Kkjv1m, { keywordCount: _ }),
                    leadingAccessory: { type: "icon", icon: T.ShieldIcon },
                    onFocus: function () {
                        u || (g(!0), m());
                    },
                    children: S,
                })
            );
        })(nY, nZ.getGuildId()),
        tw = (0, f.A)(n5, nW, {
            shouldHideMediaOptions: tt,
            contentType: n$?.contentType,
            originalContentType: n$?.originalContentType,
        }),
        tk =
            ((nH = (0, nT.Fg)(nW)),
            (nK = null != n$ && (0, nT.qo)({ type: nC.D.GenericMedia, media: n$ }, nH)),
            null != n$ && nK
                ? (0, l.jsx)(
                      r.Dr,
                      {
                          id: "report-image-false-positive",
                          label: x.intl.string(x.t.ZH7P2h),
                          action: function () {
                              null != n$ &&
                                  (0, eU.mM)(async () => {
                                      let { default: e } = await t(544135);
                                      return (n) =>
                                          (0, l.jsx)(e, {
                                              channelId: nW.channel_id,
                                              messageId: nW.id,
                                              mediaItemUrl: n$.url,
                                              ...n,
                                          });
                                  });
                          },
                          leadingAccessory: { type: "icon", icon: nv.ImageWarningIcon },
                          icon: nv.ImageWarningIcon,
                      },
                      "report-image-false-positive",
                  )
                : null),
        tP =
            ((nq = nW.getContentMessage()),
            (0, eC.Lt)(nq.flags, U.pr7.IS_VOICE_MESSAGE) && 0 !== nq.attachments.length
                ? (0, l.jsx)(r.Dr, {
                      id: "save-voice-message-audio",
                      label: x.intl.string(x.t.vbAEaA),
                      leadingAccessory: { type: "icon", icon: nG.DownloadIcon },
                      icon: nG.DownloadIcon,
                      action: () => {
                          let e = (0, nL.XW)(nq.attachments[0].url);
                          (0, nR.h)({ href: e });
                      },
                  })
                : null),
        tU =
            ((n = { shouldHideMediaOptions: tt }),
            (nz = n$?.url ?? ""),
            (nV = (0, E.bG)([nN.Ay], () => nN.Ay.isVideoStatsEnabled(nz))),
            (nJ = a.useCallback(() => {
                "" !== nz && (0, nN.FM)(nz);
            }, [nz])),
            null != n$ && (0, nO.XB)(n$.contentType) && n?.shouldHideMediaOptions !== !0
                ? (0, l.jsx)(r.sL, {
                      id: "video-stats-for-nerds",
                      label: "Stats for Nerds",
                      leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                      checked: nV,
                      action: nJ,
                  })
                : null),
        tB = (0, p.A)(n8 ?? n6, n7, nW, { shouldHideMediaOptions: tt }),
        tX = (0, A.A)({ id: nW.id, label: x.intl.string(x.t.zBoHlf), shiftId: `${nW.channel_id}-${nW.id}` }),
        tF = (function (e) {
            let { messageId: n, itemId: t, type: i, imageSrc: o } = e,
                s = et.Q_.useSetting(),
                c = a.useCallback(() => {
                    (0, ef.C)(n);
                }, [n]),
                d = a.useCallback(() => {
                    null != t && (0, ef.C)(t);
                }, [t]),
                u = a.useCallback(() => {
                    null != o && (0, ef.C)(o);
                }, [o]),
                g = a.useCallback(() => {
                    null != o && (0, eb.A)(o);
                }, [o]),
                A = "sticker" === i;
            if (!s || !ef.p5 || ("emoji" !== i && !A) || null == t) return null;
            let m = A ? x.intl.string(x.t.SJ3249) : x.intl.string(x.t.Ap2oVy),
                f = A ? x.intl.string(x.t.B1ubHx) : x.intl.string(x.t.cIoudn),
                p = A ? x.intl.string(x.t["qAEi+C"]) : x.intl.string(x.t.gDAM2n);
            return (0, l.jsxs)(r.Dr, {
                id: "message-details",
                label: x.intl.string(x.t.IqqJNI),
                leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                children: [
                    (0, l.jsx)(r.Dr, {
                        id: "copy-message-id",
                        label: x.intl.string(x.t.zBoHlf),
                        action: c,
                        leadingAccessory: { type: "icon", icon: eh.IdIcon },
                    }),
                    (0, l.jsx)(r.Dr, {
                        id: "copy-item-id",
                        label: m,
                        action: d,
                        leadingAccessory: { type: "icon", icon: eh.IdIcon },
                    }),
                    null != o &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)(r.Dr, {
                                    id: "copy-image-link",
                                    label: f,
                                    action: u,
                                    leadingAccessory: { type: "icon", icon: eI.LinkIcon },
                                }),
                                (0, l.jsx)(r.Dr, {
                                    id: "open-image-link",
                                    label: p,
                                    action: g,
                                    leadingAccessory: { type: "icon", icon: eE.BrowserIcon },
                                    trailingIndicator: { type: "icon", icon: e_.LinkExternalSmallIcon },
                                }),
                            ],
                        }),
                ],
            });
        })({ messageId: nW.id, itemId: n0, type: nQ, imageSrc: n6 }),
        tH = (0, l.jsx)(r.rX, { children: tF ?? tX }),
        tK = (0, l.jsxs)(r.rX, { children: [tN, tO, tw, tk, tP, tU] });
    return (0, l.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: te,
        onClose: n4,
        "aria-label": tn,
        onSelect: tl,
        children: [
            (0, l.jsx)(r.rX, { children: to }),
            (0, l.jsx)(r.rX, { children: tr }),
            (0, l.jsxs)(r.rX, { children: ["" === nY ? ta : null, ts, tj] }),
            (0, l.jsxs)(r.rX, { children: [tc, td, tu, tg] }),
            (0, l.jsxs)(r.rX, { children: [tA, tm, tf, tp, ty, th, tI, tE, t_, tb, tS, tx, tM, tD] }),
            (0, l.jsxs)(r.rX, { children: [tv, tC, tT, n3 && tG, n3 && tL, tR] }),
            tH,
            tK,
            null == tF && (0, l.jsx)(r.rX, { children: tB }),
        ],
    });
}
