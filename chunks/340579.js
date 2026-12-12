t.d(n, { default: () => nX, c: () => nF });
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
    b = t(46653),
    _ = (((i = {})[(i.END_EARLY = 0)] = "END_EARLY"), i);
let S = [];
var j = t(146587);
let x = {
    [_.END_EARLY]: (e) =>
        (0, l.jsx)(r.Dr, {
            id: "end-poll-early",
            label: j.intl.string(j.t.grdwwt),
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
    N = t(850216),
    R = t(364806),
    w = t(979816),
    O = t(204300),
    k = t(264349),
    U = t(727419),
    P = t(652215),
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
        ((null != n && Y.A.canChatInGuild(n) && Q.A.can(P.xBc.ADD_REACTIONS, e)) || e.isPrivate()) && !e.isSystemDM()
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
    eb = t(509434),
    e_ = t(975807),
    eS = t(22231),
    ej = t(138399),
    ex = t(697470),
    eM = t(202863),
    eD = t(531190),
    ev = t(371803),
    eC = t(253925),
    eT = t(843626),
    eG = t(427209);
t(938796);
var eL = t(665260),
    eN = t(563119),
    eR = t(581925),
    ew = t(521427),
    eO = t(20883),
    ek = t(979766),
    eU = t(866665),
    eP = t(816426);
let eB = ["slight_smile", "frowning", "smile", "stuck_out_tongue", "wink"];
function eX(e) {
    let { emoji: n, isFocused: t } = e,
        { animated: i, src: a, surrogates: o } = n;
    return (
        null == a && null != n.id
            ? (a = ei.Ay.getEmojiURL({ id: n.id, animated: !!i, size: 20 }))
            : null == a && (a = ea.Ay.getURL(o)),
        (0, l.jsx)(eU.m, {
            text: (0, ea.N)(n),
            hideOnClick: !0,
            spacing: 16,
            forceOpen: t,
            children: (0, l.jsx)("div", {
                "aria-label": j.intl.formatToPlainString(j.t["/iYSo6"], { emojiName: n.name }),
                className: K()(eP.x6, { [eP.in]: t }),
                children:
                    null == a || "" === a.trim()
                        ? (0, l.jsx)("span", { className: K()("emoji", "emoji-text", eP.Kk), children: o })
                        : (0, l.jsx)("img", { className: eP.Kk, src: a, alt: "" }),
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
    e2 = t(897411),
    e3 = t(400528),
    e6 = t(374710),
    e7 = t(715757),
    e5 = t(967198),
    e9 = t(287809),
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
    nb = t(485845),
    n_ = t(778712),
    nS = t(803306),
    nj = t(966327),
    nx = t(597929),
    nM = t(682163),
    nD = t(100663),
    nv = t(260509),
    nC = t(619019),
    nT = t(734057),
    nG = t(71393),
    nL = t(87221),
    nN = t(930125),
    nR = t(282108),
    nw = t(32880),
    nO = t(803316),
    nk = t(421682),
    nU = t(953584),
    nP = t(273185),
    nB = t(258576);
function nX(e) {
    let n,
        t,
        i,
        a,
        r,
        s,
        {
            channel: d,
            message: A,
            target: m,
            mediaItem: f,
            shouldHideMediaOptions: p,
            onSelect: y,
            onHeightUpdate: h,
        } = e,
        { analyticsLocations: I } = (0, g.Ay)([u.A.MESSAGE_CONTEXT_MENU]),
        E = m,
        b = m.getAttribute("data-type"),
        _ = m.getAttribute("data-id"),
        S = m.getAttribute("data-name");
    if (null != f) t = n = a = f.url;
    else
        for (; (0, o.vq)(E);)
            ((0, o.vq)(E, HTMLImageElement) && null != E.src && (t = E.src),
                (0, o.vq)(E, HTMLVideoElement) &&
                    (i = "" !== E.currentSrc ? E.currentSrc : "" !== E.src ? E.src : E.poster),
                E.hasAttribute("data-conjure-project-id") && (s = E.getAttribute("data-conjure-project-id")),
                E.hasAttribute("data-composite-image") && (t = void 0),
                (0, o.vq)(E, HTMLAnchorElement) &&
                    null != E.href &&
                    ((n = E.href),
                    (r = E.textContent),
                    null == t &&
                        "img" === E.getAttribute("data-role") &&
                        ((t = n),
                        E.hasAttribute("data-safe-src") &&
                            "" !== E.getAttribute("data-safe-src") &&
                            (a = E.getAttribute("data-safe-src")))),
                (E = E.parentElement));
    let x = document.getSelection()?.toString() ?? "";
    return (0, l.jsx)(g.f5, {
        value: I,
        children: nF({
            message: A,
            channel: d,
            mediaItem: f,
            textSelection: x,
            favoriteableType: b,
            favoriteableId: _,
            favoriteableName: S,
            itemHref: n,
            itemSrc: t,
            itemVideoSrc: i,
            itemSafeSrc: a,
            itemTextContent: r,
            conjureProjectId: s,
            canReport: !0,
            onHeightUpdate: h,
            onSelect: y,
            onClose: c.Z_,
            navId: "message",
            ariaLabel: j.intl.string(j.t.ChPNkN),
            shouldHideMediaOptions: p,
        }),
    });
}
function nF(e) {
    var n;
    let i,
        o,
        u,
        h,
        I,
        _,
        B,
        q,
        K,
        ei,
        er,
        eU,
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
        nQ,
        {
            message: n0,
            channel: n1,
            mediaItem: n8,
            textSelection: n2,
            favoriteableType: n3,
            favoriteableId: n6,
            favoriteableName: n7,
            itemHref: n5,
            itemSrc: n9,
            itemVideoSrc: n4,
            itemSafeSrc: te,
            itemTextContent: tn,
            conjureProjectId: tt,
            canReport: ti,
            onHeightUpdate: tl,
            onSelect: ta,
            onClose: to,
            navId: tr,
            ariaLabel: ts,
            shouldHideMediaOptions: tc = !1,
        } = e,
        td = a.useRef(null);
    (a.useEffect(() => {
        td.current = Date.now();
    }, []),
        a.useEffect(
            () => () => {
                if (null != td.current) {
                    let e = Date.now() - td.current;
                    D.default.track(P.HAw.MESSAGE_MENU_TIME_TO_CLOSE, {
                        time_to_close_ms: e,
                        channel_id: n1.id,
                        guild_id: n1.getGuildId() ?? void 0,
                        message_id: n0.id,
                    });
                }
            },
            [n1, n0],
        ));
    let tu = a.useCallback(() => {
            if (null != td.current) {
                let e = Date.now() - td.current;
                D.default.track(P.HAw.MESSAGE_MENU_TIME_TO_SELECT, {
                    time_to_first_click_ms: e,
                    channel_id: n1.id,
                    guild_id: n1.getGuildId() ?? void 0,
                    message_id: n0.id,
                });
            }
            ta?.();
        }, [ta, n1, n0]),
        tg =
            ((i = (0, W.D6)(n1.guild_id).filter(
                (e) =>
                    !(e.useSpriteSheet && eB.indexOf(e.uniqueName ?? "") >= 0) &&
                    !ea.Ay.isEmojiPremiumLocked({ emoji: e, channel: n1, intention: eo.EmojiIntention.REACTION }),
            )).length > 4 && (i.length = 4),
            (o = et.jW.useSetting()),
            (u = (0, en.Id)(n1)),
            (0, E.bG)([Y.A, Q.A], () => o && u && ee(n1), [n1, u, o]) &&
            i.length > 0 &&
            n0.type !== P.lAJ.MEDIA_MENTION_MESSAGE
                ? (0, l.jsx)(r.rX, {
                      className: eP.iE,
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
                                      (0, Z.BB)(n1.id, n0.id, (0, $.jq)(e), Z.qN.MESSAGE_CONTEXT_MENU);
                                  },
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              n,
                          ),
                      ),
                  })
                : null),
        tA = (0, m.A)(n2),
        tm = (0, y.A)(n2),
        tf = (function (e, n) {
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
                label: j.intl.string(j.t.lfIHs4),
                leadingAccessory: { type: "icon", icon: V.ReactionIcon },
                action: () => {
                    el._.dispatchKeyed(P.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                },
                color: "default",
                children: (0, l.jsxs)(l.Fragment, {
                    children: [
                        c,
                        (0, l.jsx)(r.bX, {}),
                        (0, l.jsx)(r.Dr, {
                            color: "default",
                            id: "other-reactions",
                            label: j.intl.string(j.t["OBCR+p"]),
                            icon: V.ReactionIcon,
                            leadingAccessory: { type: "icon", icon: J.ViewReactionIcon },
                            action: () => {
                                el._.dispatchKeyed(P.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                            },
                        }),
                    ],
                }),
            });
        })(n0, n1),
        tp =
            ((h = (0, E.bG)([b.default], () => b.default.getId())),
            (I = (0, en.Id)(n1)),
            (_ = (0, en.s5)(n1)),
            (0, ex.A)(n0, h) && I && !_
                ? (0, l.jsx)(r.Dr, {
                      id: "edit",
                      label: j.intl.string(j.t.fsBWmS),
                      action: () => ej.A.startEditMessageRecord(n1.id, n0),
                      leadingAccessory: { type: "icon", icon: eS.PencilIcon },
                      icon: eS.PencilIcon,
                  })
                : null),
        ty =
            ((B = (0, eZ.u)(n1, n0)),
            (q = (0, eW.A)()),
            !B || q
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reply",
                      label: j.intl.string(j.t["5IEsGx"]),
                      leadingAccessory: { type: "icon", icon: eJ.ArrowAngleLeftUpIcon },
                      icon: eJ.ArrowAngleLeftUpIcon,
                      action: (e) => {
                          (0, ed.$b)(n1, n0, e);
                      },
                  })),
        th = (0, eT.m)(n0)
            ? (0, l.jsx)(r.Dr, {
                  id: "forward",
                  label: j.intl.string(j.t.I3ltXO),
                  leadingAccessory: { type: "icon", icon: eG.A },
                  icon: eG.A,
                  action: () => {
                      (0, ed.Z4)(n1, n0);
                  },
              })
            : null,
        tI = (0, en.n)(n1, n0)
            ? (0, l.jsx)(r.Dr, {
                  id: "thread",
                  label: j.intl.string(j.t.rBIGBL),
                  leadingAccessory: { type: "icon", icon: ns.ThreadIcon },
                  icon: ns.ThreadIcon,
                  action: () => {
                      (0, ed.Nw)(n1, n0);
                  },
              })
            : null,
        tE = (function (e) {
            if (!ef.p5) return null;
            let n = e.getContentMessage(),
                t = (0, em._c)(n) ? (0, eA.kC)(n.components) : n.content;
            return null == t || 0 === t.length
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "copy-text",
                      label: j.intl.string(j.t.JrGD7E),
                      leadingAccessory: { type: "icon", icon: eg.CopyIcon },
                      icon: eg.CopyIcon,
                      action: () => {
                          (0, ef.C)(t);
                      },
                  });
        })(n0),
        tb = (function (e) {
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
                                let r = a ?? (0, j.getAvailableLocales)().find((e) => e.value === o)?.name ?? o;
                                (np.has(e.id) || np.set(e.id, e.content),
                                    (0, v.P0)({
                                        text: j.intl.formatToPlainString(j.t.Znl8Z8, { targetLanguage: r }),
                                        icon: nd.MagicWandIcon,
                                    }));
                                try {
                                    let n = await nc.Bo.post({
                                        url: P.Rsh.AI_TRANSLATE,
                                        body: { content: e.content, locale: o },
                                        rejectWithError: (0, nc.fT)(),
                                    });
                                    n.body &&
                                        (ng.h.dispatch({
                                            type: "MESSAGE_UPDATE",
                                            message: { id: e.id, channel_id: e.channel_id, content: n.body.content },
                                        }),
                                        (0, v.P0)({
                                            text: j.intl.formatToPlainString(j.t.FtVUqm, { targetLanguage: r }),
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
                    ((n = (0, j.getAvailableLocales)()),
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
                          label: j.intl.string(j.t.JC9BXn),
                          leadingAccessory: { type: "icon", icon: nu.LanguageIcon },
                          icon: nu.LanguageIcon,
                          action: o,
                          disabled: s,
                      })
                    : (0, l.jsx)(r.Dr, {
                          id: "translate",
                          label: s ? j.intl.string(j.t.SVKIdU) : j.intl.string(j.t["6epDlR"]),
                          action: () => i(),
                          leadingAccessory: { type: "icon", icon: nu.LanguageIcon },
                          disabled: s,
                          children: d,
                      })
                : null;
        })(n0),
        t_ = (0, ek.A)(n0, n1),
        tS = (0, ew.kn)(n0, n1, "MessageContextMenu")
            ? (0, eL.Lt)(n0.flags, P.pr7.IS_GUILD_OFFICIAL)
                ? (0, l.jsx)(r.Dr, {
                      id: "guild-official-unset",
                      action: () => {
                          ej.A.patchMessageGuildOfficial(n1.id, n0.id, !1);
                      },
                      label: j.intl.string(j.t["2km5Gf"]),
                      leadingAccessory: { type: "icon", icon: eN.StampXIcon },
                  })
                : (0, l.jsx)(r.Dr, {
                      id: "guild-official-set",
                      action: () => {
                          ej.A.patchMessageGuildOfficial(n1.id, n0.id, !0);
                      },
                      label: j.intl.string(j.t["lE/PG3"]),
                      leadingAccessory: { type: "icon", icon: eR.StampIcon },
                  })
            : null,
        tj = (0, H.A)(n0, n1),
        tx = (0, M.A)({
            commandType: d.kc.MESSAGE,
            commandTargetId: n0.id,
            channel: n1,
            guildId: void 0,
            onHeightUpdate: tl,
            showIcon: !0,
        }),
        tM =
            n0.state !== P.cmJ.SEND_FAILED
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "resend",
                      label: j.intl.string(j.t.lXHojr),
                      leadingAccessory: { type: "icon", icon: nt.RefreshIcon },
                      action: () => (0, nl.A)(n1, n0, void 0, ni.A.getOptions(n0.id)),
                  }),
        tD = (0, eO.A)(n0, n1),
        tv =
            null != (K = n1.getGuildId()) &&
            n0.type === P.lAJ.USER_JOIN &&
            Q.A.canWithPartialContext(P.xBc.MANAGE_GUILD, { guildId: K })
                ? (0, l.jsx)(r.Dr, {
                      id: "configure",
                      label: j.intl.string(j.t.NpHUi1),
                      leadingAccessory: { type: "icon", icon: ec.CircleQuestionIcon },
                      icon: ec.CircleQuestionIcon,
                      action: () => (0, ed.vc)(n1),
                  })
                : null,
        tC = (0, eu.A)(n0, n1),
        tT =
            ((ei = (0, nI.WU)(n1.getGuildId(), "message_context_menu")),
            (er = (0, E.bG)(
                [nh.A, nE.A],
                () => {
                    let e = nE.A.getConversationForMessage(n1.id, n0.id);
                    return null != e && nh.A.hasConversation(n1.id, e) ? e : null;
                },
                [n1.id, n0.id],
            )),
            (eU = a.useCallback(() => {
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
                      action: eU,
                  })
                : null),
        tG =
            ((nX = (0, E.bG)([nr.A], () => nr.A.isSpeakingMessage(n1.id, n0.id), [n1, n0])),
            "" === n0.content
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "tts",
                      label: nX ? j.intl.string(j.t.CJ30BP) : j.intl.string(j.t.yGLjXF),
                      leadingAccessory: { type: "icon", icon: na.ChatSpeakIcon },
                      icon: na.ChatSpeakIcon,
                      action: () => (nX ? (0, no.pr)() : (0, no.kP)(n1, n0)),
                  })),
        tL =
            null == n0.reactions || 0 === n0.reactions.length || (n0.isPoll() && !(0, eH.Gh)(n0))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reactions",
                      label: j.intl.string(j.t.wikODq),
                      leadingAccessory: { type: "icon", icon: J.ViewReactionIcon },
                      icon: J.ViewReactionIcon,
                      action: () =>
                          (0, eF.mM)(async () => {
                              let { default: e } = await Promise.all([t.e(569080), t.e(998186)]).then(
                                  t.bind(t, 112753),
                              );
                              return (n) => (0, l.jsx)(e, { ...n, message: n0 });
                          }),
                  }),
        tN =
            0 ===
            (nF = (function (e) {
                let n = (0, E.bG)([b.default], () => b.default.getId()),
                    { poll: t } = e;
                if (!e.isPoll() || null == t) return S;
                let i = [];
                return (t.expiry.isSameOrBefore(Date.now()) || e.author.id !== n || i.push(0), i);
            })(n0)).length
                ? null
                : (0, l.jsx)(l.Fragment, { children: nF.map((e) => x[e](n0)) }),
        tR = (function (e) {
            let { analyticsLocations: n } = (0, g.Ay)(),
                t = e.interactionMetadata?.authorizing_integration_owners[nb.b.USER_INSTALL],
                i = e.interactionMetadata?.authorizing_integration_owners[nb.b.GUILD_INSTALL],
                o = e.interactionMetadata?.user.id,
                s = (0, E.bG)([e9.default], () => e9.default.getUser(t)),
                c = (0, E.bG)([nG.A], () => nG.A.getGuild(i)),
                d = nT.A.getChannel(e.channel_id),
                u = d?.getGuildId(),
                A = (0, E.bG)([e9.default], () => e9.default.getUser(o));
            if (
                (a.useEffect(() => {
                    null == s && null != t && (0, nS.wz)(t);
                }, [s, t]),
                !(0, nx._)(e))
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
                    subtext: j.intl.formatToPlainString(j.t.ShLXXB, { application: e.author.username }),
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
                        iconLeft: () => (0, l.jsx)(nj.A, { user: s, size: n_._3.SIZE_20 }),
                        subtext: j.intl.formatToPlainString(j.t.ShLXXB, { application: e.author.username }),
                    }));
            return (0, l.jsxs)(r.Dr, {
                id: "view-interaction-info",
                label: j.intl.string(j.t.Rjezbz),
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
                              iconLeft: () => (0, l.jsx)(nj.A, { user: A, size: n_._3.SIZE_20 }),
                              id: "interaction-user",
                              label: A.username,
                              subtext: j.intl.string(j.t["04gxNg"]),
                          })
                        : null,
                ],
            });
        })(n0),
        tw = (function (e, n) {
            let { reducedMotion: t } = a.useContext(z.C),
                i = (0, en.Id)(n),
                o = (0, E.bG)([Q.A], () => Q.A.can(P.xBc.MANAGE_MESSAGES, n) && i, [n, i]),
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
                      label: j.intl.string(j.t["zx/e4P"]),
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
                                                title: j.intl.string(j.t["73GqTz"]),
                                                body: j.intl.string(j.t.dmy5bn),
                                                confirmText: j.intl.string(j.t.p89ACt),
                                                confirmVariant: "critical-primary",
                                                cancelText: j.intl.string(j.t.gm1Vej),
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
        })(n0, n1),
        tO =
            ((nH = (0, en.Id)(n1)),
            !(0, E.bG)([Q.A], () => Q.A.can(P.xBc.MANAGE_MESSAGES, n1) && nH, [n1, nH]) ||
            null == n0.reactions ||
            0 === n0.reactions.length ||
            (n0.isPoll() && !(0, eH.Gh)(n0))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-reactions",
                      label: j.intl.string(j.t.ZbtGBm),
                      leadingAccessory: { type: "icon", icon: eq.ReactionMinusIcon },
                      action: function (e) {
                          e.shiftKey
                              ? (0, Z.Go)(n1.id, n0.id)
                              : eK.A.show({
                                    title: j.intl.string(j.t.iz3vYX),
                                    body: j.intl.string(j.t.VpjOCo),
                                    confirmText: j.intl.string(j.t.p89ACt),
                                    confirmVariant: "critical-primary",
                                    cancelText: j.intl.string(j.t.gm1Vej),
                                    onConfirm: () => {
                                        (0, Z.Go)(n1.id, n0.id);
                                    },
                                });
                      },
                      color: "danger",
                  })),
        tk = (0, ep.A)(n0, n1),
        tU =
            ((nq = (0, E.bG)([e5.A], () => e5.A.getGuildId())),
            (nK = (0, e7.Qo)(nq)),
            (0, e4.ul)(n0)
                ? (0, l.jsx)(r.Dr, {
                      id: "report",
                      label: nK ? j.intl.string(j.t.n5EBAJ) : j.intl.string(j.t.GwbdGe),
                      action: () => (0, e2.V2)(n0, "web_message_context_menu"),
                      icon: nK ? eY.ClydeIcon : eQ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: nK ? eY.ClydeIcon : eQ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tP =
            ((nz = (0, E.bG)([e1.Ay], () => e1.Ay.get("iar_testing"))),
            (nV = (0, E.bG)([e9.default], () => e9.default.getCurrentUser())),
            (0, e4.ul)(n0) && null != nV && nV.isStaff() && nz
                ? (0, l.jsx)(r.Dr, {
                      id: "staff-test-message-report",
                      label: "[STAFF] Test Message Report",
                      action: () => (0, e2.Rj)(n0, "web_message_context_menu"),
                      icon: eQ.FlagIcon,
                      leadingAccessory: { type: "icon", icon: eQ.FlagIcon },
                      color: "danger",
                  })
                : null),
        tB = (function (e) {
            let n = (0, E.bG)([e3.A], () => e3.A.hasReportedMessage(e.channel_id, e.id)),
                t = (0, e6.KB)(e),
                i = t ? [e$.M.REPORT_TO_MOD_NEW_TAG] : [],
                [a, o] = (0, e8.kn)(i);
            return ((0, e0.l0)(() => {
                t && o(ne.i.AUTO_DISMISS);
            }),
            t)
                ? (0, l.jsx)(r.Dr, {
                      id: "report-to-mod",
                      label: n ? j.intl.string(nn.default["8wsdng"]) : j.intl.string(nn.default["1D+vqy"]),
                      action: () => {
                          (o(ne.i.USER_DISMISS), (0, e2.dy)(e));
                      },
                      icon: eQ.FlagIcon,
                      disabled: n,
                      leadingAccessory: { type: "icon", icon: eQ.FlagIcon },
                      badge: a === e$.M.REPORT_TO_MOD_NEW_TAG ? "new" : void 0,
                      color: "danger",
                  })
                : null;
        })(n0),
        tX = (0, eC.A)({ type: n3, id: n6, name: n7 }),
        tF = (function (e, n, t, i) {
            let l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
                o = a.useMemo(
                    () => ("" !== l ? null : null != e ? (0, ev.A)(e) : (0, ev.H)(n.embeds, t, i)),
                    [e, n.embeds, t, i, l],
                ),
                r = null != o && (0, eM.q)("MessageContextMenu");
            return (0, eD.A)(r ? o : null);
        })(n8, n0, n4 ?? n9, n5, n2),
        tH = (function (e, n) {
            let { perGuildMaxCount: t } = N.i$[F],
                { isLoading: i, saveRule: o, errorMessage: s } = (0, R.S)(),
                { createNewEditingRule: d } = (0, R.U)(),
                [u, g] = a.useState(!1),
                [A, m] = (0, L.H6)(n),
                { rulesByTriggerType: f, updateRule: p } = (0, L.wP)(n),
                y = a.useMemo(() => f[F] ?? [], [f]),
                h = 0 === y.length,
                I = t > y.length && !h;
            if (!a.useMemo(() => (0, w.i_)(n), [n]) || null == e || 0 === e.length || null == n) return null;
            let E = e.split(" "),
                b = E.length;
            try {
                (0, G.wk)(E, 1e3);
            } catch (e) {
                return null;
            }
            function _() {
                null == e ||
                    (null != n &&
                        ((0, c.Z_)(),
                        U.A.open(n, P.BEX.GUILD_AUTOMOD),
                        setTimeout(() => {
                            d(n, F, { triggerMetadata: { keywordFilter: [e], regexPatterns: [], allowList: [] } });
                        }, 400)));
            }
            let S = (0, l.jsx)(r.Dr, { id: "automod-rules-loading", label: j.intl.string(j.t.ZTNur7) });
            return (
                A ||
                    (S = (0, l.jsxs)(l.Fragment, {
                        children: [
                            h &&
                                (0, l.jsx)(r.Dr, {
                                    id: "add-first-rule",
                                    label: j.intl.string(j.t.f72Zqb),
                                    action: _,
                                    disabled: i,
                                }),
                            y.map((n) => {
                                let t = (0, N.J6)(F).reduce((e, t) => {
                                    let i = n.actions.find((e) => {
                                        let { type: n } = e;
                                        return t === n;
                                    });
                                    if (null == i) return e;
                                    let l = (0, O.x)(t, i);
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
                                                              text: j.intl.string(j.t.wH6L0r),
                                                              variant: "critical",
                                                          })
                                                        : (0, v.P0)({
                                                              text: j.intl.string(j.t["0rdYm2"]),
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
                                            label: j.intl.string(j.t["0K5jDE"]),
                                            action: _,
                                            disabled: i,
                                        }),
                                    ],
                                }),
                        ],
                    })),
                (0, l.jsx)(r.Dr, {
                    id: "guild-automod-add-selection",
                    label: j.intl.formatToPlainString(j.t.Kkjv1m, { keywordCount: b }),
                    leadingAccessory: { type: "icon", icon: T.ShieldIcon },
                    onFocus: function () {
                        u || (g(!0), m());
                    },
                    children: S,
                })
            );
        })(n2, n1.getGuildId()),
        tq = (0, f.A)(te, n0, {
            shouldHideMediaOptions: tc,
            contentType: n8?.contentType,
            originalContentType: n8?.originalContentType,
        }),
        tK =
            ((nJ = (0, nR.Fg)(n0)),
            (nW = null != n8 && (0, nR.qo)({ type: nN.D.GenericMedia, media: n8 }, nJ)),
            null != n8 && nW
                ? (0, l.jsx)(
                      r.Dr,
                      {
                          id: "report-image-false-positive",
                          label: j.intl.string(j.t.ZH7P2h),
                          action: function () {
                              null != n8 &&
                                  (0, eF.mM)(async () => {
                                      let { default: e } = await t(544135);
                                      return (n) =>
                                          (0, l.jsx)(e, {
                                              channelId: n0.channel_id,
                                              messageId: n0.id,
                                              mediaItemUrl: n8.url,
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
        tz =
            ((nZ = n0.getContentMessage()),
            (0, eL.Lt)(nZ.flags, P.pr7.IS_VOICE_MESSAGE) && 0 !== nZ.attachments.length
                ? (0, l.jsx)(r.Dr, {
                      id: "save-voice-message-audio",
                      label: j.intl.string(j.t.vbAEaA),
                      leadingAccessory: { type: "icon", icon: nw.DownloadIcon },
                      icon: nw.DownloadIcon,
                      action: () => {
                          let e = (0, nO.XW)(nZ.attachments[0].url);
                          (0, nk.h)({ href: e });
                      },
                  })
                : null),
        tV =
            ((n = { shouldHideMediaOptions: tc }),
            (n$ = n8?.url ?? ""),
            (nY = (0, E.bG)([nU.Ay], () => nU.Ay.isVideoStatsEnabled(n$))),
            (nQ = a.useCallback(() => {
                "" !== n$ && (0, nU.FM)(n$);
            }, [n$])),
            null != n8 && (0, nP.XB)(n8.contentType) && n?.shouldHideMediaOptions !== !0
                ? (0, l.jsx)(r.sL, {
                      id: "video-stats-for-nerds",
                      label: "Stats for Nerds",
                      leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                      checked: nY,
                      action: nQ,
                  })
                : null),
        tJ = (0, p.A)(n5 ?? n9, tn, n0, { shouldHideMediaOptions: tc }),
        tW = (0, A.A)({ id: n0.id, label: j.intl.string(j.t.zBoHlf), shiftId: `${n0.channel_id}-${n0.id}` }),
        tZ = (0, A.A)({ id: tt, label: j.intl.string(nB.default["nm/zuU"]) }),
        t$ = (function (e) {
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
                    null != o && (0, e_.A)(o);
                }, [o]),
                A = "sticker" === i;
            if (!s || !ef.p5 || ("emoji" !== i && !A) || null == t) return null;
            let m = A ? j.intl.string(j.t.SJ3249) : j.intl.string(j.t.Ap2oVy),
                f = A ? j.intl.string(j.t.B1ubHx) : j.intl.string(j.t.cIoudn),
                p = A ? j.intl.string(j.t["qAEi+C"]) : j.intl.string(j.t.gDAM2n);
            return (0, l.jsxs)(r.Dr, {
                id: "message-details",
                label: j.intl.string(j.t.IqqJNI),
                leadingAccessory: { type: "icon", icon: ey.CircleInformationIcon },
                children: [
                    (0, l.jsx)(r.Dr, {
                        id: "copy-message-id",
                        label: j.intl.string(j.t.zBoHlf),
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
                                    trailingIndicator: { type: "icon", icon: eb.LinkExternalSmallIcon },
                                }),
                            ],
                        }),
                ],
            });
        })({ messageId: n0.id, itemId: n6, type: n3, imageSrc: n9 }),
        tY = (0, l.jsxs)(r.rX, { children: [t$ ?? tW, tZ] }),
        tQ = (0, l.jsxs)(r.rX, { children: [tX, tF, tH, tq, tK, tz, tV] });
    return (0, l.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: tr,
        onClose: to,
        "aria-label": ts,
        onSelect: tu,
        children: [
            (0, l.jsx)(r.rX, { children: tA }),
            (0, l.jsx)(r.rX, { children: tm }),
            (0, l.jsxs)(r.rX, { children: ["" === n2 ? tg : null, tf, tL] }),
            (0, l.jsxs)(r.rX, { children: [tp, ty, th, tI] }),
            (0, l.jsxs)(r.rX, { children: [tE, tb, t_, tS, tj, tx, tM, tD, tv, tC, tT, tG, tN, tR] }),
            (0, l.jsxs)(r.rX, { children: [tw, tO, tk, ti && tU, ti && tP, tB] }),
            tY,
            tQ,
            null == t$ && (0, l.jsx)(r.rX, { children: tJ }),
        ],
    });
}
