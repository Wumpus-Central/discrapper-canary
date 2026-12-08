t.d(n, { default: () => nB, c: () => nX });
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
    q = t(503698),
    K = t.n(q),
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
    el = t(203982),
    ea = t(690521),
    eo = t(307731),
    er = t(482496);
function es(e) {
    let { emoji: n, reducedMotionEnabled: t, className: i = "", isFocused: a = !1 } = e;
    return (0, l.jsx)("img", {
        className: K()(i, er.Z),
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
    eM = t(202863),
    eD = t(531190),
    ev = t(371803),
    eC = t(253925),
    eT = t(843626),
    eG = t(427209);
t(938796);
var eL = t(665260),
    eR = t(563119),
    eN = t(581925),
    eO = t(521427),
    ew = t(20883),
    ek = t(979766),
    eP = t(866665),
    eU = t(816426);
let eB = ["slight_smile", "frowning", "smile", "stuck_out_tongue", "wink"];
function eX(e) {
    let { emoji: n, isFocused: t } = e,
        { animated: i, src: a, surrogates: o } = n;
    return (
        null == a && null != n.id
            ? (a = ei.Ay.getEmojiURL({ id: n.id, animated: !!i, size: 20 }))
            : null == a && (a = ea.Ay.getURL(o)),
        (0, l.jsx)(eP.m, {
            text: (0, ea.N)(n),
            hideOnClick: !0,
            spacing: 16,
            forceOpen: t,
            children: (0, l.jsx)("div", {
                "aria-label": x.intl.formatToPlainString(x.t["/iYSo6"], { emojiName: n.name }),
                className: K()(eU.x6, { [eU.in]: t }),
                children:
                    null == a || "" === a.trim()
                        ? (0, l.jsx)("span", { className: K()("emoji", "emoji-text", eU.Kk), children: o })
                        : (0, l.jsx)("img", { className: eU.Kk, src: a, alt: "" }),
            }),
        })
    );
}
var eF = t(192308),
    eH = t(969632),
    eq = t(997571),
    eK = t(157559),
    ez = t(769297);
function eV(e) {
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
var eJ = t(110384),
    eW = t(973196),
    eZ = t(517997),
    e$ = t(554146),
    eY = t(111159),
    eQ = t(138134),
    e0 = t(964486),
    e1 = t(865116),
    e8 = t(263775),
    e3 = t(928658),
    e2 = t(400528),
    e6 = t(374710),
    e9 = t(715757),
    e5 = t(967198),
    e7 = t(287809),
    e4 = t(628691),
    ne = t(49999),
    nn = t(964079),
    nt = t(663417),
    ni = t(965407),
    nl = t(249700),
    na = t(556112),
    no = t(54570),
    nr = t(8880),
    ns = t(163328),
    nc = t(620632),
    nd = t(152367),
    nu = t(37646),
    ng = t(73153),
    nA = t(147087),
    nm = t(773669),
    nf = t(132183);
let np = new Map();
var ny = t(534890),
    nh = t(181041),
    nI = t(828488),
    nE = t(461207),
    n_ = t(485845),
    nb = t(778712),
    nS = t(803306),
    nx = t(966327),
    nj = t(597929),
    nM = t(682163),
    nD = t(100663),
    nv = t(260509),
    nC = t(619019),
    nT = t(734057),
    nG = t(71393),
    nL = t(87221),
    nR = t(930125),
    nN = t(282108),
    nO = t(32880),
    nw = t(803316),
    nk = t(889558),
    nP = t(953584),
    nU = t(273185);
function nB(e) {
    let n,
        t,
        i,
        a,
        r,
        {
            channel: s,
            message: d,
            target: A,
            mediaItem: m,
            shouldHideMediaOptions: f,
            onSelect: p,
            onHeightUpdate: y,
        } = e,
        { analyticsLocations: h } = (0, g.Ay)([u.A.MESSAGE_CONTEXT_MENU]),
        I = A,
        E = A.getAttribute("data-type"),
        _ = A.getAttribute("data-id"),
        b = A.getAttribute("data-name");
    if (null != m) t = n = a = m.url;
    else
        for (; (0, o.vq)(I);)
            ((0, o.vq)(I, HTMLImageElement) && null != I.src && (t = I.src),
                (0, o.vq)(I, HTMLVideoElement) &&
                    (i = "" !== I.currentSrc ? I.currentSrc : "" !== I.src ? I.src : I.poster),
                I.hasAttribute("data-composite-image") && (t = void 0),
                (0, o.vq)(I, HTMLAnchorElement) &&
                    null != I.href &&
                    ((n = I.href),
                    (r = I.textContent),
                    null == t &&
                        "img" === I.getAttribute("data-role") &&
                        ((t = n),
                        I.hasAttribute("data-safe-src") &&
                            "" !== I.getAttribute("data-safe-src") &&
                            (a = I.getAttribute("data-safe-src")))),
                (I = I.parentElement));
    let S = document.getSelection()?.toString() ?? "";
    return (0, l.jsx)(g.f5, {
        value: h,
        children: nX({
            message: d,
            channel: s,
            mediaItem: m,
            textSelection: S,
            favoriteableType: E,
            favoriteableId: _,
            favoriteableName: b,
            itemHref: n,
            itemSrc: t,
            itemVideoSrc: i,
            itemSafeSrc: a,
            itemTextContent: r,
            canReport: !0,
            onHeightUpdate: y,
            onSelect: p,
            onClose: c.Z_,
            navId: "message",
            ariaLabel: x.intl.string(x.t.ChPNkN),
            shouldHideMediaOptions: f,
        }),
    });
}
function nX(e) {
    var n;
    let i,
        o,
        u,
        h,
        I,
        b,
        B,
        q,
        K,
        ei,
        er,
        eP,
        nB,
        nX,
        nF,
        nH,
        nq,
        nK,
        nz,
        nV,
        nJ,
        nW,
        nZ,
        n$,
        nY,
        {
            message: nQ,
            channel: n0,
            mediaItem: n1,
            textSelection: n8,
            favoriteableType: n3,
            favoriteableId: n2,
            favoriteableName: n6,
            itemHref: n9,
            itemSrc: n5,
            itemVideoSrc: n7,
            itemSafeSrc: n4,
            itemTextContent: te,
            canReport: tn,
            onHeightUpdate: tt,
            onSelect: ti,
            onClose: tl,
            navId: ta,
            ariaLabel: to,
            shouldHideMediaOptions: tr = !1,
        } = e,
        ts = a.useRef(null);
    (a.useEffect(() => {
        ts.current = Date.now();
    }, []),
        a.useEffect(
            () => () => {
                if (null != ts.current) {
                    let e = Date.now() - ts.current;
                    D.default.track(U.HAw.MESSAGE_MENU_TIME_TO_CLOSE, {
                        time_to_close_ms: e,
                        channel_id: n0.id,
                        guild_id: n0.getGuildId() ?? void 0,
                        message_id: nQ.id,
                    });
                }
            },
            [n0, nQ],
        ));
    let tc = a.useCallback(() => {
            if (null != ts.current) {
                let e = Date.now() - ts.current;
                D.default.track(U.HAw.MESSAGE_MENU_TIME_TO_SELECT, {
                    time_to_first_click_ms: e,
                    channel_id: n0.id,
                    guild_id: n0.getGuildId() ?? void 0,
                    message_id: nQ.id,
                });
            }
            ti?.();
        }, [ti, n0, nQ]),
        td =
            ((i = (0, W.D6)(n0.guild_id).filter(
                (e) =>
                    !(e.useSpriteSheet && eB.indexOf(e.uniqueName ?? "") >= 0) &&
                    !ea.Ay.isEmojiPremiumLocked({ emoji: e, channel: n0, intention: eo.EmojiIntention.REACTION }),
            )).length > 4 && (i.length = 4),
            (o = et.jW.useSetting()),
            (u = (0, en.Id)(n0)),
            (0, E.bG)([Y.A, Q.A], () => o && u && ee(n0), [n0, u, o]) &&
            i.length > 0 &&
            nQ.type !== U.lAJ.MEDIA_MENTION_MESSAGE
                ? (0, l.jsx)(r.rX, {
                      className: eU.iE,
                      children: i.map((e, n) =>
                          (0, l.jsx)(
                              r.Dr,
                              {
                                  id: `quickreact-${e.id ?? n}`,
                                  render: (n) => {
                                      let { isFocused: t } = n;
                                      return (0, l.jsx)(eX, { emoji: e, isFocused: t });
                                  },
                                  action: () => {
                                      (0, Z.BB)(n0.id, nQ.id, (0, $.jq)(e), Z.qN.MESSAGE_CONTEXT_MENU);
                                  },
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              n,
                          ),
                      ),
                  })
                : null),
        tu = (0, m.A)(n8),
        tg = (0, y.A)(n8),
        tA = (function (e, n) {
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
        })(nQ, n0),
        tm =
            ((h = (0, E.bG)([_.default], () => _.default.getId())),
            (I = (0, en.Id)(n0)),
            (b = (0, en.s5)(n0)),
            (0, ej.A)(nQ, h) && I && !b
                ? (0, l.jsx)(r.Dr, {
                      id: "edit",
                      label: x.intl.string(x.t.fsBWmS),
                      action: () => ex.A.startEditMessageRecord(n0.id, nQ),
                      leadingAccessory: { type: "icon", icon: eS.PencilIcon },
                      icon: eS.PencilIcon,
                  })
                : null),
        tf =
            ((B = (0, eZ.u)(n0, nQ)),
            (q = (0, eW.A)()),
            !B || q
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reply",
                      label: x.intl.string(x.t["5IEsGx"]),
                      leadingAccessory: { type: "icon", icon: eJ.ArrowAngleLeftUpIcon },
                      icon: eJ.ArrowAngleLeftUpIcon,
                      action: (e) => {
                          (0, ed.$b)(n0, nQ, e);
                      },
                  })),
        tp = (0, eT.m)(nQ)
            ? (0, l.jsx)(r.Dr, {
                  id: "forward",
                  label: x.intl.string(x.t.I3ltXO),
                  leadingAccessory: { type: "icon", icon: eG.A },
                  icon: eG.A,
                  action: () => {
                      (0, ed.Z4)(n0, nQ);
                  },
              })
            : null,
        ty = (0, en.n)(n0, nQ)
            ? (0, l.jsx)(r.Dr, {
                  id: "thread",
                  label: x.intl.string(x.t.rBIGBL),
                  leadingAccessory: { type: "icon", icon: ns.ThreadIcon },
                  icon: ns.ThreadIcon,
                  action: () => {
                      (0, ed.Nw)(n0, nQ);
                  },
              })
            : null,
        th = (function (e) {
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
        })(nQ),
        tI = (function (e) {
            let n,
                {
                    handleTranslate: i,
                    handleRevertTranslation: o,
                    isTranslating: s,
                    isTranslated: c,
                } = (function (e) {
                    let [n, t] = a.useState(!1),
                        i = (0, E.bG)([nm.default], () => nm.default.locale);
                    return {
                        handleTranslate: a.useCallback(
                            async (l, a) => {
                                if (n) return;
                                let o = l ?? i;
                                t(!0);
                                let r = a ?? (0, x.getAvailableLocales)().find((e) => e.value === o)?.name ?? o;
                                (np.has(e.id) || np.set(e.id, e.content),
                                    (0, v.P0)({
                                        text: x.intl.formatToPlainString(x.t.Znl8Z8, { targetLanguage: r }),
                                        icon: nd.MagicWandIcon,
                                    }));
                                try {
                                    let n = await nc.Bo.post({
                                        url: U.Rsh.AI_TRANSLATE,
                                        body: { content: e.content, locale: o },
                                        rejectWithError: (0, nc.fT)(),
                                    });
                                    n.body &&
                                        (ng.h.dispatch({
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
                            let n = np.get(e.id);
                            null != n &&
                                (ng.h.dispatch({
                                    type: "MESSAGE_UPDATE",
                                    message: { id: e.id, channel_id: e.channel_id, content: n },
                                }),
                                np.delete(e.id));
                        }, [e.id, e.channel_id]),
                        isTranslating: n,
                        isTranslated: np.has(e.id),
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
                                        icon: () => (0, l.jsx)("img", { alt: "", src: n, className: nf.M }),
                                        leadingAccessory: { type: "image", src: n },
                                        action: () => i(e.value, e.name),
                                        disabled: s,
                                    },
                                    e.value,
                                );
                            }),
                        [i, s, n],
                    )),
                u = (0, nA.b)();
            return null != e.content && "" !== e.content.trim() && u
                ? c
                    ? (0, l.jsx)(r.Dr, {
                          id: "revert-translation",
                          label: x.intl.string(x.t.JC9BXn),
                          leadingAccessory: { type: "icon", icon: nu.LanguageIcon },
                          icon: nu.LanguageIcon,
                          action: o,
                          disabled: s,
                      })
                    : (0, l.jsx)(r.Dr, {
                          id: "translate",
                          label: s ? x.intl.string(x.t.SVKIdU) : x.intl.string(x.t["6epDlR"]),
                          action: () => i(),
                          leadingAccessory: { type: "icon", icon: nu.LanguageIcon },
                          disabled: s,
                          children: d,
                      })
                : null;
        })(nQ),
        tE = (0, ek.A)(nQ, n0),
        t_ = (0, eO.kn)(nQ, n0, "MessageContextMenu")
            ? (0, eL.Lt)(nQ.flags, U.pr7.IS_GUILD_OFFICIAL)
                ? (0, l.jsx)(r.Dr, {
                      id: "guild-official-unset",
                      action: () => {
                          ex.A.patchMessageGuildOfficial(n0.id, nQ.id, !1);
                      },
                      label: x.intl.string(x.t["2km5Gf"]),
                      leadingAccessory: { type: "icon", icon: eR.StampXIcon },
                  })
                : (0, l.jsx)(r.Dr, {
                      id: "guild-official-set",
                      action: () => {
                          ex.A.patchMessageGuildOfficial(n0.id, nQ.id, !0);
                      },
                      label: x.intl.string(x.t["lE/PG3"]),
                      leadingAccessory: { type: "icon", icon: eN.StampIcon },
                  })
            : null,
        tb = (0, H.A)(nQ, n0),
        tS = (0, M.A)({
            commandType: d.kc.MESSAGE,
            commandTargetId: nQ.id,
            channel: n0,
            guildId: void 0,
            onHeightUpdate: tt,
            showIcon: !0,
        }),
        tx =
            nQ.state !== U.cmJ.SEND_FAILED
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "resend",
                      label: x.intl.string(x.t.lXHojr),
                      leadingAccessory: { type: "icon", icon: nt.RefreshIcon },
                      action: () => (0, nl.A)(n0, nQ, void 0, ni.A.getOptions(nQ.id)),
                  }),
        tj = (0, ew.A)(nQ, n0),
        tM =
            null != (K = n0.getGuildId()) &&
            nQ.type === U.lAJ.USER_JOIN &&
            Q.A.canWithPartialContext(U.xBc.MANAGE_GUILD, { guildId: K })
                ? (0, l.jsx)(r.Dr, {
                      id: "configure",
                      label: x.intl.string(x.t.NpHUi1),
                      leadingAccessory: { type: "icon", icon: ec.CircleQuestionIcon },
                      icon: ec.CircleQuestionIcon,
                      action: () => (0, ed.vc)(n0),
                  })
                : null,
        tD = (0, eu.A)(nQ, n0),
        tv =
            ((ei = (0, nI.WU)(n0.getGuildId(), "message_context_menu")),
            (er = (0, E.bG)(
                [nh.A, nE.A],
                () => {
                    let e = nE.A.getConversationForMessage(n0.id, nQ.id);
                    return null != e && nh.A.hasConversation(n0.id, e) ? e : null;
                },
                [n0.id, nQ.id],
            )),
            (eP = a.useCallback(() => {
                null != er &&
                    (console.log("[ConversationHighlighting]", nE.A.getConversation(er)),
                    window.open(`https://yap-time.vibeyard.tools/?conversation=${er}`, "_blank"));
            }, [er])),
            ei && null != er
                ? (0, l.jsx)(r.Dr, {
                      id: "view-conversation",
                      label: "View Conversation",
                      leadingAccessory: { type: "icon", icon: ny.ChatIcon },
                      icon: ny.ChatIcon,
                      action: eP,
                  })
                : null),
        tC =
            ((nB = (0, E.bG)([nr.A], () => nr.A.isSpeakingMessage(n0.id, nQ.id), [n0, nQ])),
            "" === nQ.content
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "tts",
                      label: nB ? x.intl.string(x.t.CJ30BP) : x.intl.string(x.t.yGLjXF),
                      leadingAccessory: { type: "icon", icon: na.ChatSpeakIcon },
                      icon: na.ChatSpeakIcon,
                      action: () => (nB ? (0, no.pr)() : (0, no.kP)(n0, nQ)),
                  })),
        tT =
            null == nQ.reactions || 0 === nQ.reactions.length || (nQ.isPoll() && !(0, eH.Gh)(nQ))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reactions",
                      label: x.intl.string(x.t.wikODq),
                      leadingAccessory: { type: "icon", icon: J.ViewReactionIcon },
                      icon: J.ViewReactionIcon,
                      action: () =>
                          (0, eF.mM)(async () => {
                              let { default: e } = await Promise.all([t.e(569080), t.e(998186)]).then(
                                  t.bind(t, 112753),
                              );
                              return (n) => (0, l.jsx)(e, { ...n, message: nQ });
                          }),
                  }),
        tG =
            0 ===
            (nX = (function (e) {
                let n = (0, E.bG)([_.default], () => _.default.getId()),
                    { poll: t } = e;
                if (!e.isPoll() || null == t) return S;
                let i = [];
                return (t.expiry.isSameOrBefore(Date.now()) || e.author.id !== n || i.push(0), i);
            })(nQ)).length
                ? null
                : (0, l.jsx)(l.Fragment, { children: nX.map((e) => j[e](nQ)) }),
        tL = (function (e) {
            let { analyticsLocations: n } = (0, g.Ay)(),
                t = e.interactionMetadata?.authorizing_integration_owners[n_.b.USER_INSTALL],
                i = e.interactionMetadata?.authorizing_integration_owners[n_.b.GUILD_INSTALL],
                o = e.interactionMetadata?.user.id,
                s = (0, E.bG)([e7.default], () => e7.default.getUser(t)),
                c = (0, E.bG)([nG.A], () => nG.A.getGuild(i)),
                d = nT.A.getChannel(e.channel_id),
                u = d?.getGuildId(),
                A = (0, E.bG)([e7.default], () => e7.default.getUser(o));
            if (
                (a.useEffect(() => {
                    null == s && null != t && (0, nS.wz)(t);
                }, [s, t]),
                !(0, nj._)(e))
            )
                return null;
            null == A && (A = new nC.A(e.interactionMetadata?.user));
            let m = null;
            if (null != c) {
                let n = (0, nv.Iv)(c, 18, !0);
                m = (0, l.jsx)(r.Dr, {
                    disabled: !0,
                    iconLeft: () => (0, l.jsx)(nM.Ay, { guild: c, size: nM.Ay.Sizes.MINI }),
                    leadingAccessory: null != n ? { type: "image", src: n } : void 0,
                    id: "integration-owner",
                    label: c.name,
                    subtext: x.intl.formatToPlainString(x.t.ShLXXB, { application: e.author.username }),
                });
            } else
                null != s &&
                    (m = (0, l.jsx)(r.Dr, {
                        action: () =>
                            (0, nD.openUserProfileModal)({
                                userId: s.id,
                                guildId: u,
                                channelId: e.channel_id,
                                sourceAnalyticsLocations: n,
                            }),
                        leadingAccessory: { type: "avatar", src: s.getAvatarURL(u, 18) },
                        id: "integration-owner",
                        label: s.username,
                        iconLeft: () => (0, l.jsx)(nx.A, { user: s, size: nb._3.SIZE_20 }),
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
                                  (0, nD.openUserProfileModal)({
                                      userId: A.id,
                                      guildId: u,
                                      channelId: e.channel_id,
                                      sourceAnalyticsLocations: n,
                                  }),
                              leadingAccessory: { type: "avatar", src: A.getAvatarURL(u, 18) },
                              iconLeft: () => (0, l.jsx)(nx.A, { user: A, size: nb._3.SIZE_20 }),
                              id: "interaction-user",
                              label: A.username,
                              subtext: x.intl.string(x.t["04gxNg"]),
                          })
                        : null,
                ],
            });
        })(nQ),
        tR = (function (e, n) {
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
            return !o || null == e.reactions || 0 === e.reactions.length || (e.isPoll() && !(0, eH.Gh)(e))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-emoji-reactions",
                      label: x.intl.string(x.t["zx/e4P"]),
                      leadingAccessory: { type: "icon", icon: ez.RemoveReactionIcon },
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
                                          : eK.A.show({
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
                                  icon: (e) => (0, l.jsx)(eV, { ...e, reducedMotionEnabled: t.enabled, emoji: i }),
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              i.name ?? i.id,
                          ),
                      ),
                  });
        })(nQ, n0),
        tN =
            ((nF = (0, en.Id)(n0)),
            !(0, E.bG)([Q.A], () => Q.A.can(U.xBc.MANAGE_MESSAGES, n0) && nF, [n0, nF]) ||
            null == nQ.reactions ||
            0 === nQ.reactions.length ||
            (nQ.isPoll() && !(0, eH.Gh)(nQ))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-reactions",
                      label: x.intl.string(x.t.ZbtGBm),
                      leadingAccessory: { type: "icon", icon: eq.ReactionMinusIcon },
                      action: function (e) {
                          e.shiftKey
                              ? (0, Z.Go)(n0.id, nQ.id)
                              : eK.A.show({
                                    title: x.intl.string(x.t.iz3vYX),
                                    body: x.intl.string(x.t.VpjOCo),
                                    confirmText: x.intl.string(x.t.p89ACt),
                                    confirmVariant: "critical-primary",
                                    cancelText: x.intl.string(x.t.gm1Vej),
                                    onConfirm: () => {
                                        (0, Z.Go)(n0.id, nQ.id);
                                    },
                                });
                      },
                      color: "danger",
                  })),
        tO = (0, ep.A)(nQ, n0),
        tw =
            ((nH = (0, E.bG)([e5.A], () => e5.A.getGuildId())),
            (nq = (0, e9.Qo)(nH)),
            (0, e4.ul)(nQ)
                ? (0, l.jsx)(r.Dr, {
                      id: "report",
                      label: nq ? x.intl.string(x.t.n5EBAJ) : x.intl.string(x.t.GwbdGe),
                      action: () => (0, e3.V2)(nQ, "web_message_context_menu"),
                      icon: nq ? eY.ClydeIcon : eQ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: nq ? eY.ClydeIcon : eQ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tk =
            ((nK = (0, E.bG)([e1.Ay], () => e1.Ay.get("iar_testing"))),
            (nz = (0, E.bG)([e7.default], () => e7.default.getCurrentUser())),
            (0, e4.ul)(nQ) && null != nz && nz.isStaff() && nK
                ? (0, l.jsx)(r.Dr, {
                      id: "staff-test-message-report",
                      label: "[STAFF] Test Message Report",
                      action: () => (0, e3.Rj)(nQ, "web_message_context_menu"),
                      icon: eQ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: eQ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tP = (function (e) {
            let n = (0, E.bG)([e2.A], () => e2.A.hasReportedMessage(e.channel_id, e.id)),
                t = (0, e6.KB)(e),
                i = t ? [e$.M.REPORT_TO_MOD_NEW_TAG] : [],
                [a, o] = (0, e8.kn)(i);
            return ((0, e0.l0)(() => {
                t && o(ne.i.AUTO_DISMISS);
            }),
            t)
                ? (0, l.jsx)(r.Dr, {
                      id: "report-to-mod",
                      label: n ? x.intl.string(nn.default["8wsdng"]) : x.intl.string(nn.default["1D+vqy"]),
                      action: () => {
                          (o(ne.i.USER_DISMISS), (0, e3.dy)(e));
                      },
                      icon: eQ.FlagIcon,
                      disabled: n,
                      leadingAccessory: { type: "icon", icon: eQ.FlagIcon },
                      badge: a === e$.M.REPORT_TO_MOD_NEW_TAG ? "new" : void 0,
                      color: "danger",
                  })
                : null;
        })(nQ),
        tU = (0, eC.A)({ type: n3, id: n2, name: n6 }),
        tB = (function (e, n, t, i) {
            let l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
                o = a.useMemo(
                    () => ("" !== l ? null : null != e ? (0, ev.A)(e) : (0, ev.H)(n.embeds, t, i)),
                    [e, n.embeds, t, i, l],
                ),
                r = null != o && (0, eM.q)("MessageContextMenu");
            return (0, eD.A)(r ? o : null);
        })(n1, nQ, n7 ?? n5, n9, n8),
        tX = (function (e, n) {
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
        })(n8, n0.getGuildId()),
        tF = (0, f.A)(n4, nQ, {
            shouldHideMediaOptions: tr,
            contentType: n1?.contentType,
            originalContentType: n1?.originalContentType,
        }),
        tH =
            ((nV = (0, nN.Fg)(nQ)),
            (nJ = null != n1 && (0, nN.qo)({ type: nR.D.GenericMedia, media: n1 }, nV)),
            null != n1 && nJ
                ? (0, l.jsx)(
                      r.Dr,
                      {
                          id: "report-image-false-positive",
                          label: x.intl.string(x.t.ZH7P2h),
                          action: function () {
                              null != n1 &&
                                  (0, eF.mM)(async () => {
                                      let { default: e } = await t(544135);
                                      return (n) =>
                                          (0, l.jsx)(e, {
                                              channelId: nQ.channel_id,
                                              messageId: nQ.id,
                                              mediaItemUrl: n1.url,
                                              ...n,
                                          });
                                  });
                          },
                          leadingAccessory: { type: "icon", icon: nL.ImageWarningIcon },
                          icon: nL.ImageWarningIcon,
                      },
                      "report-image-false-positive",
                  )
                : null),
        tq =
            ((nW = nQ.getContentMessage()),
            (0, eL.Lt)(nW.flags, U.pr7.IS_VOICE_MESSAGE) && 0 !== nW.attachments.length
                ? (0, l.jsx)(r.Dr, {
                      id: "save-voice-message-audio",
                      label: x.intl.string(x.t.vbAEaA),
                      leadingAccessory: { type: "icon", icon: nO.DownloadIcon },
                      icon: nO.DownloadIcon,
                      action: () => {
                          let e = (0, nw.XW)(nW.attachments[0].url);
                          (0, nk.h)({ href: e });
                      },
                  })
                : null),
        tK =
            ((n = { shouldHideMediaOptions: tr }),
            (nZ = n1?.url ?? ""),
            (n$ = (0, E.bG)([nP.Ay], () => nP.Ay.isVideoStatsEnabled(nZ))),
            (nY = a.useCallback(() => {
                "" !== nZ && (0, nP.FM)(nZ);
            }, [nZ])),
            null != n1 && (0, nU.XB)(n1.contentType) && n?.shouldHideMediaOptions !== !0
                ? (0, l.jsx)(r.sL, {
                      id: "video-stats-for-nerds",
                      label: "Stats for Nerds",
                      leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                      checked: n$,
                      action: nY,
                  })
                : null),
        tz = (0, p.A)(n9 ?? n5, te, nQ, { shouldHideMediaOptions: tr }),
        tV = (0, A.A)({ id: nQ.id, label: x.intl.string(x.t.zBoHlf), shiftId: `${nQ.channel_id}-${nQ.id}` }),
        tJ = (function (e) {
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
        })({ messageId: nQ.id, itemId: n2, type: n3, imageSrc: n5 }),
        tW = (0, l.jsx)(r.rX, { children: tJ ?? tV }),
        tZ = (0, l.jsxs)(r.rX, { children: [tU, tB, tX, tF, tH, tq, tK] });
    return (0, l.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: ta,
        onClose: tl,
        "aria-label": to,
        onSelect: tc,
        children: [
            (0, l.jsx)(r.rX, { children: tu }),
            (0, l.jsx)(r.rX, { children: tg }),
            (0, l.jsxs)(r.rX, { children: ["" === n8 ? td : null, tA, tT] }),
            (0, l.jsxs)(r.rX, { children: [tm, tf, tp, ty] }),
            (0, l.jsxs)(r.rX, { children: [th, tI, tE, t_, tb, tS, tx, tj, tM, tD, tv, tC, tG, tL] }),
            (0, l.jsxs)(r.rX, { children: [tR, tN, tO, tn && tw, tn && tk, tP] }),
            tW,
            tZ,
            null == tJ && (0, l.jsx)(r.rX, { children: tz }),
        ],
    });
}
