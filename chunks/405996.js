t.d(n, { default: () => nH, c: () => nq });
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
    A = t(582242),
    m = t(989518),
    f = t(50268),
    p = t(373963),
    y = t(115184),
    h = t(777933),
    I = t(826308),
    E = t(337358),
    b = t(180662);
t(321073);
var _ = t(855986),
    j = t(46653),
    S = (((i = {})[(i.END_EARLY = 0)] = "END_EARLY"), i);
let x = [];
var M = t(146587);
let D = {
    [S.END_EARLY]: (e) =>
        (0, l.jsx)(r.Dr, {
            id: "end-poll-early",
            label: M.intl.string(M.t.grdwwt),
            icon: E.ClockXIcon,
            leadingAccessory: { type: "icon", icon: E.ClockXIcon },
            action: () => {
                b.A.endPollEarly({ channelId: e.channel_id, messageId: e.id });
            },
            iconProps: { color: "currentColor" },
        }),
};
var v = t(173500),
    C = t(129230),
    T = t(858899),
    G = t(834730),
    L = t(231483),
    N = t(627794),
    R = t(928348),
    w = t(53594),
    O = t(364806),
    k = t(979816),
    P = t(204300),
    U = t(264349),
    B = t(727419),
    X = t(652215),
    F = t(890634),
    H = t(654502);
let q = F.uh.KEYWORD;
var K = t(880457),
    z = t(503698),
    V = t.n(z),
    J = t(844222),
    W = t(460905),
    Z = t(217306),
    $ = t(822123),
    Y = t(649963),
    Q = t(815807),
    ee = t(834942),
    en = t(576705);
let et = (e) => {
    let n = e.getGuildId();
    return (
        ((null != n && ee.A.canChatInGuild(n) && en.A.can(X.xBc.ADD_REACTIONS, e)) || e.isPrivate()) && !e.isSystemDM()
    );
};
var ei = t(406704),
    el = t(253932),
    ea = t(486020),
    eo = t(203982),
    er = t(690521),
    es = t(307731),
    ec = t(482496);
function ed(e) {
    let { emoji: n, reducedMotionEnabled: t, className: i = "", isFocused: a = !1 } = e;
    return (0, l.jsx)("img", {
        className: V()(i, ec.Z),
        src:
            null != n.id
                ? ea.Ay.getEmojiURL({ id: n.id, animated: n.animated && (!t || a), size: 18 })
                : er.Ay.getURL(n.optionallyDiverseSequence ?? ""),
        alt: "",
    });
}
var eu = t(290136),
    eg = t(519222),
    eA = t(345254),
    em = t(624479),
    ef = t(257249),
    ep = t(383233),
    ey = t(957565),
    eh = t(483768),
    eI = t(885574),
    eE = t(473935),
    eb = t(173936),
    e_ = t(93688),
    ej = t(509434),
    eS = t(975807),
    ex = t(22231),
    eM = t(966608),
    eD = t(697470),
    ev = t(202863),
    eC = t(531190),
    eT = t(371803),
    eG = t(253925),
    eL = t(843626),
    eN = t(427209);
t(938796);
var eR = t(665260),
    ew = t(563119),
    eO = t(581925),
    ek = t(521427),
    eP = t(20883),
    eU = t(979766),
    eB = t(866665),
    eX = t(816426);
let eF = ["slight_smile", "frowning", "smile", "stuck_out_tongue", "wink"];
function eH(e) {
    let { emoji: n, isFocused: t } = e,
        { animated: i, src: a, surrogates: o } = n;
    return (
        null == a && null != n.id
            ? (a = ea.Ay.getEmojiURL({ id: n.id, animated: !!i, size: 20 }))
            : null == a && (a = er.Ay.getURL(o)),
        (0, l.jsx)(eB.m, {
            text: (0, er.N)(n),
            hideOnClick: !0,
            spacing: 16,
            forceOpen: t,
            children: (0, l.jsx)("div", {
                "aria-label": M.intl.formatToPlainString(M.t["/iYSo6"], { emojiName: n.name }),
                className: V()(eX.x6, { [eX.in]: t }),
                children:
                    null == a || "" === a.trim()
                        ? (0, l.jsx)("span", { className: V()("emoji", "emoji-text", eX.Kk), children: o })
                        : (0, l.jsx)("img", { className: eX.Kk, src: a, alt: "" }),
            }),
        })
    );
}
var eq = t(192308),
    eK = t(969632),
    ez = t(997571),
    eV = t(157559),
    eJ = t(769297);
function eW(e) {
    let { emoji: n, reducedMotionEnabled: t, className: i = "", isFocused: a = !1 } = e;
    return (0, l.jsx)("img", {
        className: i,
        src:
            null != n.id
                ? ea.Ay.getEmojiURL({ id: n.id, animated: n.animated && (!t || a), size: 18 })
                : er.Ay.getURL(n.name ?? ""),
        alt: "",
    });
}
var eZ = t(110384),
    e$ = t(973196),
    eY = t(517997),
    eQ = t(554146),
    e0 = t(111159),
    e8 = t(138134),
    e2 = t(964486),
    e6 = t(865116),
    e1 = t(263775),
    e7 = t(928658),
    e3 = t(400528),
    e9 = t(374710),
    e4 = t(715757),
    e5 = t(967198),
    ne = t(287809),
    nn = t(628691),
    nt = t(49999),
    ni = t(177451),
    nl = t(663417),
    na = t(965407),
    no = t(249700),
    nr = t(556112),
    ns = t(54570),
    nc = t(8880),
    nd = t(163328),
    nu = t(620632),
    ng = t(152367),
    nA = t(37646),
    nm = t(73153),
    nf = t(147087),
    np = t(773669),
    ny = t(132183);
let nh = new Map();
var nI = t(534890),
    nE = t(181041),
    nb = t(828488),
    n_ = t(461207),
    nj = t(485845),
    nS = t(778712),
    nx = t(803306),
    nM = t(966327),
    nD = t(597929),
    nv = t(682163),
    nC = t(100663),
    nT = t(260509),
    nG = t(619019),
    nL = t(734057),
    nN = t(71393),
    nR = t(87221),
    nw = t(930125),
    nO = t(282108),
    nk = t(32880),
    nP = t(803316),
    nU = t(421682),
    nB = t(953584),
    nX = t(273185),
    nF = t(215380);
function nH(e) {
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
        j = m.getAttribute("data-name");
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
    let S = document.getSelection()?.toString() ?? "";
    return (0, l.jsx)(g.f5, {
        value: I,
        children: nq({
            message: A,
            channel: d,
            mediaItem: f,
            textSelection: S,
            favoriteableType: b,
            favoriteableId: _,
            favoriteableName: j,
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
            ariaLabel: M.intl.string(M.t.ChPNkN),
            shouldHideMediaOptions: p,
        }),
    });
}
function nq(e) {
    var n;
    let i,
        o,
        u,
        E,
        b,
        S,
        F,
        z,
        V,
        ea,
        ec,
        eB,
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
        n0,
        n8,
        {
            message: n2,
            channel: n6,
            mediaItem: n1,
            textSelection: n7,
            favoriteableType: n3,
            favoriteableId: n9,
            favoriteableName: n4,
            itemHref: n5,
            itemSrc: te,
            itemVideoSrc: tn,
            itemSafeSrc: tt,
            itemTextContent: ti,
            conjureProjectId: tl,
            canReport: ta,
            onHeightUpdate: to,
            onSelect: tr,
            onClose: ts,
            navId: tc,
            ariaLabel: td,
            shouldHideMediaOptions: tu = !1,
        } = e,
        tg = a.useRef(null);
    (a.useEffect(() => {
        tg.current = Date.now();
    }, []),
        a.useEffect(
            () => () => {
                if (null != tg.current) {
                    let e = Date.now() - tg.current;
                    C.default.track(X.HAw.MESSAGE_MENU_TIME_TO_CLOSE, {
                        time_to_close_ms: e,
                        channel_id: n6.id,
                        guild_id: n6.getGuildId() ?? void 0,
                        message_id: n2.id,
                    });
                }
            },
            [n6, n2],
        ));
    let tA = a.useCallback(() => {
            if (null != tg.current) {
                let e = Date.now() - tg.current;
                C.default.track(X.HAw.MESSAGE_MENU_TIME_TO_SELECT, {
                    time_to_first_click_ms: e,
                    channel_id: n6.id,
                    guild_id: n6.getGuildId() ?? void 0,
                    message_id: n2.id,
                });
            }
            tr?.();
        }, [tr, n6, n2]),
        tm =
            ((i = (0, $.D6)(n6.guild_id).filter(
                (e) =>
                    !(e.useSpriteSheet && eF.indexOf(e.uniqueName ?? "") >= 0) &&
                    !er.Ay.isEmojiPremiumLocked({ emoji: e, channel: n6, intention: es.EmojiIntention.REACTION }),
            )).length > 4 && (i.length = 4),
            (o = el.jW.useSetting()),
            (u = (0, ei.Id)(n6)),
            (0, _.bG)([ee.A, en.A], () => o && u && et(n6), [n6, u, o]) &&
            i.length > 0 &&
            n2.type !== X.lAJ.MEDIA_MENTION_MESSAGE
                ? (0, l.jsx)(r.rX, {
                      className: eX.iE,
                      children: i.map((e, n) =>
                          (0, l.jsx)(
                              r.Dr,
                              {
                                  id: `quickreact-${e.id ?? n}`,
                                  render: (n) => {
                                      let { isFocused: t } = n;
                                      return (0, l.jsx)(eH, { emoji: e, isFocused: t });
                                  },
                                  action: () => {
                                      (0, Y.BB)(n6.id, n2.id, (0, Q.jq)(e), Y.qN.MESSAGE_CONTEXT_MENU);
                                  },
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              n,
                          ),
                      ),
                  })
                : null),
        tf = (0, p.A)(n7),
        tp = (0, I.A)(n7),
        ty = (function (e, n) {
            let { reducedMotion: t } = a.useContext(J.C),
                i = (0, ei.Id)(n),
                o = (0, _.bG)([ee.A, en.A], () => et(n) && i && !n.isMediaThread(), [n, i]),
                s = (0, $.D6)(n.getGuildId());
            if (!el.jW.getSetting() || !o) return null;
            let c = s
                .filter(
                    (e) =>
                        !er.Ay.isEmojiFilteredOrLocked({ emoji: e, channel: n, intention: es.EmojiIntention.REACTION }),
                )
                .slice(0, 12)
                .map((i, a) =>
                    (0, l.jsx)(
                        r.Dr,
                        {
                            color: "default",
                            id: i.id ?? i.optionallyDiverseSequence ?? i.name,
                            label: `:${i.name}:`,
                            icon: (e) => (0, l.jsx)(ed, { ...e, reducedMotionEnabled: t.enabled, emoji: i }),
                            leadingAccessory: {
                                type: "emoji",
                                emojiId: i.id,
                                src: null == i.id ? er.Ay.getURL(i.optionallyDiverseSequence ?? "") : void 0,
                                animated: i.animated,
                            },
                            action: () => {
                                (0, Y.BB)(n.id, e.id, (0, Q.jq)(i), Y.qN.MESSAGE_CONTEXT_MENU);
                            },
                            dontCloseOnActionIfHoldingShiftKey: !0,
                        },
                        a,
                    ),
                );
            return (0, l.jsx)(r.Dr, {
                id: "add-reaction",
                label: M.intl.string(M.t.lfIHs4),
                leadingAccessory: { type: "icon", icon: W.ReactionIcon },
                action: () => {
                    eo._.dispatchKeyed(X.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                },
                color: "default",
                children: (0, l.jsxs)(l.Fragment, {
                    children: [
                        c,
                        (0, l.jsx)(r.bX, {}),
                        (0, l.jsx)(r.Dr, {
                            color: "default",
                            id: "other-reactions",
                            label: M.intl.string(M.t["OBCR+p"]),
                            icon: W.ReactionIcon,
                            leadingAccessory: { type: "icon", icon: Z.ViewReactionIcon },
                            action: () => {
                                eo._.dispatchKeyed(X.zOV.TOGGLE_REACTION_POPOUT, e.id, { emojiPicker: !0 });
                            },
                        }),
                    ],
                }),
            });
        })(n2, n6),
        th =
            ((E = (0, _.bG)([j.default], () => j.default.getId())),
            (b = (0, ei.Id)(n6)),
            (S = (0, ei.s5)(n6)),
            (0, eD.A)(n2, E) && b && !S
                ? (0, l.jsx)(r.Dr, {
                      id: "edit",
                      label: M.intl.string(M.t.fsBWmS),
                      action: () => eM.A.startEditMessageRecord(n6.id, n2),
                      leadingAccessory: { type: "icon", icon: ex.PencilIcon },
                      icon: ex.PencilIcon,
                  })
                : null),
        tI =
            ((F = (0, eY.u)(n6, n2)),
            (z = (0, e$.A)()),
            !F || z
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reply",
                      label: M.intl.string(M.t["5IEsGx"]),
                      leadingAccessory: { type: "icon", icon: eZ.ArrowAngleLeftUpIcon },
                      icon: eZ.ArrowAngleLeftUpIcon,
                      action: (e) => {
                          (0, eg.$b)(n6, n2, e);
                      },
                  })),
        tE = (0, eL.m)(n2)
            ? (0, l.jsx)(r.Dr, {
                  id: "forward",
                  label: M.intl.string(M.t.I3ltXO),
                  leadingAccessory: { type: "icon", icon: eN.A },
                  icon: eN.A,
                  action: () => {
                      (0, eg.Z4)(n6, n2);
                  },
              })
            : null,
        tb = (0, ei.n)(n6, n2)
            ? (0, l.jsx)(r.Dr, {
                  id: "thread",
                  label: M.intl.string(M.t.rBIGBL),
                  leadingAccessory: { type: "icon", icon: nd.ThreadIcon },
                  icon: nd.ThreadIcon,
                  action: () => {
                      (0, eg.Nw)(n6, n2);
                  },
              })
            : null,
        t_ = (function (e) {
            if (!ey.p5) return null;
            let n = e.getContentMessage(),
                t = (0, ep._c)(n) ? (0, ef.kC)(n.components) : n.content;
            return null == t || 0 === t.length
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "copy-text",
                      label: M.intl.string(M.t.JrGD7E),
                      leadingAccessory: { type: "icon", icon: em.CopyIcon },
                      icon: em.CopyIcon,
                      action: () => {
                          (0, ey.C)(t);
                      },
                  });
        })(n2),
        tj = (function (e) {
            let n,
                {
                    handleTranslate: i,
                    handleRevertTranslation: o,
                    isTranslating: s,
                    isTranslated: c,
                } = (function (e) {
                    let [n, t] = a.useState(!1),
                        i = (0, _.bG)([np.default], () => np.default.locale);
                    return {
                        handleTranslate: a.useCallback(
                            async (l, a) => {
                                if (n) return;
                                let o = l ?? i;
                                t(!0);
                                let r = a ?? (0, M.getAvailableLocales)().find((e) => e.value === o)?.name ?? o;
                                (nh.has(e.id) || nh.set(e.id, e.content),
                                    (0, T.P0)({
                                        text: M.intl.formatToPlainString(M.t.Znl8Z8, { targetLanguage: r }),
                                        icon: ng.MagicWandIcon,
                                    }));
                                try {
                                    let n = await nu.Bo.post({
                                        url: X.Rsh.AI_TRANSLATE,
                                        body: { content: e.content, locale: o },
                                        rejectWithError: (0, nu.fT)(),
                                    });
                                    n.body &&
                                        (nm.h.dispatch({
                                            type: "MESSAGE_UPDATE",
                                            message: { id: e.id, channel_id: e.channel_id, content: n.body.content },
                                        }),
                                        (0, T.P0)({
                                            text: M.intl.formatToPlainString(M.t.FtVUqm, { targetLanguage: r }),
                                            variant: "success",
                                        }));
                                } finally {
                                    t(!1);
                                }
                            },
                            [e, n, i],
                        ),
                        handleRevertTranslation: a.useCallback(() => {
                            let n = nh.get(e.id);
                            null != n &&
                                (nm.h.dispatch({
                                    type: "MESSAGE_UPDATE",
                                    message: { id: e.id, channel_id: e.channel_id, content: n },
                                }),
                                nh.delete(e.id));
                        }, [e.id, e.channel_id]),
                        isTranslating: n,
                        isTranslated: nh.has(e.id),
                    };
                })(e),
                d =
                    ((n = (0, M.getAvailableLocales)()),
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
                                        icon: () => (0, l.jsx)("img", { alt: "", src: n, className: ny.M }),
                                        leadingAccessory: { type: "image", src: n },
                                        action: () => i(e.value, e.name),
                                        disabled: s,
                                    },
                                    e.value,
                                );
                            }),
                        [i, s, n],
                    )),
                u = (0, nf.b)();
            return null != e.content && "" !== e.content.trim() && u
                ? c
                    ? (0, l.jsx)(r.Dr, {
                          id: "revert-translation",
                          label: M.intl.string(M.t.JC9BXn),
                          leadingAccessory: { type: "icon", icon: nA.LanguageIcon },
                          icon: nA.LanguageIcon,
                          action: o,
                          disabled: s,
                      })
                    : (0, l.jsx)(r.Dr, {
                          id: "translate",
                          label: s ? M.intl.string(M.t.SVKIdU) : M.intl.string(M.t["6epDlR"]),
                          action: () => i(),
                          leadingAccessory: { type: "icon", icon: nA.LanguageIcon },
                          disabled: s,
                          children: d,
                      })
                : null;
        })(n2),
        tS = (0, eU.A)(n2, n6),
        tx = (0, ek.kn)(n2, n6, "MessageContextMenu")
            ? (0, eR.Lt)(n2.flags, X.pr7.IS_GUILD_OFFICIAL)
                ? (0, l.jsx)(r.Dr, {
                      id: "guild-official-unset",
                      action: () => {
                          eM.A.patchMessageGuildOfficial(n6.id, n2.id, !1);
                      },
                      label: M.intl.string(M.t["2km5Gf"]),
                      leadingAccessory: { type: "icon", icon: ew.StampXIcon },
                  })
                : (0, l.jsx)(r.Dr, {
                      id: "guild-official-set",
                      action: () => {
                          eM.A.patchMessageGuildOfficial(n6.id, n2.id, !0);
                      },
                      label: M.intl.string(M.t["lE/PG3"]),
                      leadingAccessory: { type: "icon", icon: eO.StampIcon },
                  })
            : null,
        tM = (0, K.A)(n2, n6),
        tD = (0, v.A)({
            commandType: d.kc.MESSAGE,
            commandTargetId: n2.id,
            channel: n6,
            guildId: void 0,
            onHeightUpdate: to,
            showIcon: !0,
        }),
        tv =
            n2.state !== X.cmJ.SEND_FAILED
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "resend",
                      label: M.intl.string(M.t.lXHojr),
                      leadingAccessory: { type: "icon", icon: nl.RefreshIcon },
                      action: () => (0, no.A)(n6, n2, void 0, na.A.getOptions(n2.id)),
                  }),
        tC = (0, eP.A)(n2, n6),
        tT =
            null != (V = n6.getGuildId()) &&
            n2.type === X.lAJ.USER_JOIN &&
            en.A.canWithPartialContext(X.xBc.MANAGE_GUILD, { guildId: V })
                ? (0, l.jsx)(r.Dr, {
                      id: "configure",
                      label: M.intl.string(M.t.NpHUi1),
                      leadingAccessory: { type: "icon", icon: eu.CircleQuestionIcon },
                      icon: eu.CircleQuestionIcon,
                      action: () => (0, eg.vc)(n6),
                  })
                : null,
        tG = (0, eA.A)(n2, n6),
        tL =
            (0, A.A)() && null != n2
                ? (0, l.jsx)(r.rX, {
                      children: (0, l.jsx)(r.Dr, {
                          id: "ask-cap",
                          label: "Ask Cap",
                          icon: m.A,
                          iconProps: { "aria-hidden": !0 },
                          leadingAccessory: { type: "icon", icon: m.A },
                          action: async () => {
                              let { default: e } = await Promise.all([
                                  t.e(665509),
                                  t.e(70379),
                                  t.e(417333),
                                  t.e(424199),
                                  t.e(596104),
                                  t.e(386164),
                                  t.e(968201),
                                  t.e(615643),
                                  t.e(125729),
                                  t.e(50136),
                                  t.e(888326),
                                  t.e(695765),
                                  t.e(927719),
                                  t.e(513677),
                                  t.e(361079),
                                  t.e(777489),
                                  t.e(749004),
                                  t.e(343180),
                                  t.e(3952),
                                  t.e(887093),
                                  t.e(978353),
                                  t.e(224336),
                                  t.e(863232),
                                  t.e(332447),
                                  t.e(11301),
                                  t.e(544571),
                                  t.e(959880),
                                  t.e(77333),
                                  t.e(850947),
                                  t.e(910471),
                                  t.e(813451),
                                  t.e(430858),
                                  t.e(364827),
                                  t.e(16034),
                                  t.e(399082),
                                  t.e(942374),
                                  t.e(827789),
                                  t.e(960235),
                                  t.e(486137),
                                  t.e(646284),
                                  t.e(733115),
                                  t.e(80421),
                                  t.e(206027),
                                  t.e(393336),
                                  t.e(830228),
                                  t.e(393471),
                                  t.e(637492),
                                  t.e(198329),
                                  t.e(752278),
                                  t.e(678157),
                                  t.e(755936),
                                  t.e(147662),
                                  t.e(990067),
                                  t.e(385154),
                                  t.e(130795),
                                  t.e(313537),
                                  t.e(953665),
                                  t.e(397270),
                                  t.e(406222),
                                  t.e(761597),
                                  t.e(869316),
                                  t.e(373122),
                                  t.e(221856),
                                  t.e(686367),
                                  t.e(971508),
                                  t.e(397451),
                                  t.e(920913),
                                  t.e(274501),
                                  t.e(965152),
                                  t.e(692990),
                                  t.e(305834),
                                  t.e(723625),
                                  t.e(745959),
                                  t.e(858529),
                                  t.e(599411),
                                  t.e(481987),
                                  t.e(595653),
                                  t.e(958038),
                                  t.e(719466),
                                  t.e(832728),
                                  t.e(406174),
                                  t.e(27355),
                                  t.e(126437),
                                  t.e(481647),
                                  t.e(264236),
                                  t.e(749248),
                                  t.e(713708),
                                  t.e(704434),
                                  t.e(268582),
                                  t.e(776273),
                                  t.e(900361),
                                  t.e(913823),
                                  t.e(721690),
                                  t.e(282833),
                                  t.e(832817),
                                  t.e(149522),
                                  t.e(849616),
                                  t.e(21921),
                                  t.e(572963),
                                  t.e(161379),
                                  t.e(811310),
                                  t.e(893928),
                                  t.e(391763),
                                  t.e(416143),
                                  t.e(720646),
                                  t.e(594692),
                                  t.e(844695),
                                  t.e(988077),
                                  t.e(763096),
                                  t.e(232551),
                                  t.e(385078),
                                  t.e(123216),
                                  t.e(561216),
                                  t.e(50015),
                                  t.e(942724),
                                  t.e(161275),
                                  t.e(287383),
                                  t.e(761253),
                                  t.e(829177),
                                  t.e(844780),
                                  t.e(592028),
                                  t.e(356675),
                                  t.e(106943),
                                  t.e(631644),
                                  t.e(196723),
                                  t.e(425906),
                                  t.e(676418),
                                  t.e(940258),
                                  t.e(838090),
                                  t.e(858164),
                                  t.e(362274),
                                  t.e(422891),
                                  t.e(182408),
                                  t.e(857467),
                                  t.e(331549),
                                  t.e(977547),
                                  t.e(570849),
                                  t.e(45072),
                                  t.e(139970),
                                  t.e(173764),
                                  t.e(554241),
                                  t.e(430689),
                                  t.e(41250),
                                  t.e(780262),
                                  t.e(132737),
                                  t.e(592731),
                                  t.e(521930),
                                  t.e(203930),
                                  t.e(166495),
                                  t.e(170653),
                                  t.e(890440),
                                  t.e(308555),
                                  t.e(885434),
                                  t.e(599201),
                                  t.e(586127),
                                  t.e(894747),
                                  t.e(958428),
                                  t.e(121435),
                                  t.e(317225),
                                  t.e(398793),
                                  t.e(508371),
                                  t.e(571210),
                                  t.e(854622),
                                  t.e(188379),
                                  t.e(470068),
                                  t.e(491001),
                                  t.e(344502),
                                  t.e(836863),
                                  t.e(790244),
                                  t.e(482861),
                                  t.e(179049),
                                  t.e(810034),
                                  t.e(37977),
                                  t.e(606949),
                                  t.e(655708),
                                  t.e(146070),
                                  t.e(867767),
                                  t.e(124060),
                                  t.e(146566),
                                  t.e(32661),
                                  t.e(203589),
                                  t.e(53374),
                                  t.e(376883),
                                  t.e(696123),
                                  t.e(834386),
                                  t.e(56021),
                                  t.e(590365),
                                  t.e(88342),
                                  t.e(647177),
                                  t.e(989088),
                                  t.e(132191),
                                  t.e(600607),
                                  t.e(136149),
                                  t.e(688047),
                                  t.e(870663),
                                  t.e(817989),
                                  t.e(88599),
                                  t.e(668802),
                                  t.e(718573),
                                  t.e(375441),
                                  t.e(177102),
                                  t.e(784103),
                                  t.e(444376),
                                  t.e(783276),
                                  t.e(509793),
                                  t.e(346102),
                                  t.e(545587),
                                  t.e(310612),
                                  t.e(791154),
                                  t.e(147626),
                                  t.e(647211),
                                  t.e(220507),
                                  t.e(887884),
                                  t.e(613867),
                                  t.e(936320),
                                  t.e(741678),
                                  t.e(689393),
                                  t.e(311802),
                                  t.e(727779),
                                  t.e(412743),
                                  t.e(817852),
                                  t.e(996218),
                                  t.e(631358),
                                  t.e(717602),
                                  t.e(644193),
                                  t.e(459414),
                                  t.e(614784),
                                  t.e(360781),
                                  t.e(8563),
                                  t.e(437065),
                                  t.e(891585),
                                  t.e(499941),
                                  t.e(488990),
                                  t.e(831145),
                                  t.e(277016),
                                  t.e(187856),
                                  t.e(698965),
                                  t.e(636373),
                                  t.e(384498),
                                  t.e(468076),
                                  t.e(382465),
                                  t.e(963829),
                                  t.e(294857),
                                  t.e(474488),
                                  t.e(89190),
                                  t.e(15481),
                                  t.e(271244),
                                  t.e(432209),
                                  t.e(952548),
                                  t.e(73500),
                                  t.e(632756),
                                  t.e(472627),
                                  t.e(893917),
                                  t.e(491793),
                                  t.e(9991),
                                  t.e(256001),
                                  t.e(693832),
                                  t.e(237834),
                                  t.e(538887),
                                  t.e(335395),
                                  t.e(525750),
                                  t.e(882777),
                                  t.e(214285),
                                  t.e(945413),
                                  t.e(402026),
                                  t.e(163235),
                                  t.e(924862),
                                  t.e(565617),
                                  t.e(130674),
                                  t.e(244450),
                                  t.e(564850),
                                  t.e(912773),
                                  t.e(941040),
                                  t.e(124791),
                                  t.e(648344),
                                  t.e(170104),
                                  t.e(889638),
                                  t.e(553984),
                                  t.e(499865),
                                  t.e(943780),
                                  t.e(902564),
                                  t.e(809489),
                                  t.e(782969),
                                  t.e(68904),
                                  t.e(265914),
                                  t.e(704727),
                                  t.e(374916),
                                  t.e(248330),
                                  t.e(138048),
                                  t.e(86721),
                                  t.e(919307),
                                  t.e(803332),
                                  t.e(373004),
                                  t.e(13974),
                                  t.e(938149),
                                  t.e(408362),
                                  t.e(490188),
                                  t.e(662355),
                                  t.e(875842),
                                  t.e(126780),
                                  t.e(852617),
                                  t.e(488934),
                                  t.e(280371),
                                  t.e(88160),
                                  t.e(577084),
                                  t.e(967874),
                                  t.e(737021),
                                  t.e(872648),
                                  t.e(775951),
                                  t.e(305474),
                                  t.e(338282),
                                  t.e(565065),
                                  t.e(874342),
                                  t.e(235313),
                                  t.e(533015),
                                  t.e(976516),
                                  t.e(400501),
                                  t.e(508469),
                                  t.e(985794),
                                  t.e(826240),
                                  t.e(888050),
                                  t.e(253220),
                                  t.e(695358),
                                  t.e(767837),
                                  t.e(493344),
                                  t.e(464242),
                                  t.e(851243),
                                  t.e(288738),
                                  t.e(936614),
                                  t.e(938813),
                                  t.e(996868),
                                  t.e(225622),
                                  t.e(908834),
                                  t.e(368062),
                                  t.e(252552),
                                  t.e(667092),
                                  t.e(608032),
                                  t.e(480436),
                                  t.e(859991),
                                  t.e(41991),
                                  t.e(729012),
                                  t.e(77473),
                                  t.e(209518),
                                  t.e(709371),
                                  t.e(509856),
                                  t.e(599719),
                                  t.e(371482),
                                  t.e(366931),
                                  t.e(446693),
                                  t.e(455924),
                                  t.e(382661),
                                  t.e(454625),
                                  t.e(952577),
                                  t.e(18832),
                                  t.e(823300),
                                  t.e(90373),
                                  t.e(59413),
                                  t.e(807771),
                                  t.e(312610),
                                  t.e(995950),
                                  t.e(257197),
                                  t.e(547801),
                                  t.e(194667),
                                  t.e(115754),
                                  t.e(258398),
                                  t.e(603998),
                                  t.e(371133),
                                  t.e(357462),
                                  t.e(190790),
                                  t.e(744385),
                                  t.e(797618),
                                  t.e(29664),
                                  t.e(230834),
                                  t.e(759449),
                                  t.e(421658),
                                  t.e(159127),
                                  t.e(450048),
                                  t.e(538513),
                                  t.e(677420),
                                  t.e(587244),
                                  t.e(186212),
                                  t.e(325047),
                                  t.e(579245),
                                  t.e(539319),
                                  t.e(837687),
                                  t.e(947502),
                                  t.e(708692),
                                  t.e(858337),
                                  t.e(680986),
                                  t.e(652212),
                                  t.e(919726),
                                  t.e(415545),
                                  t.e(250478),
                                  t.e(490010),
                                  t.e(531741),
                                  t.e(896137),
                                  t.e(679211),
                                  t.e(366651),
                                  t.e(303730),
                                  t.e(28561),
                                  t.e(691671),
                                  t.e(324622),
                                  t.e(981237),
                                  t.e(559669),
                                  t.e(957506),
                                  t.e(795093),
                                  t.e(465157),
                                  t.e(963584),
                                  t.e(446800),
                                  t.e(660249),
                                  t.e(440142),
                                  t.e(920481),
                                  t.e(692484),
                                  t.e(97210),
                                  t.e(993610),
                                  t.e(612287),
                                  t.e(356821),
                                  t.e(332875),
                                  t.e(720064),
                                  t.e(329004),
                                  t.e(121570),
                                  t.e(906723),
                                  t.e(678050),
                                  t.e(752516),
                                  t.e(733416),
                                  t.e(644816),
                                  t.e(658216),
                                  t.e(636652),
                                  t.e(343266),
                                  t.e(617823),
                                  t.e(935948),
                                  t.e(571180),
                                  t.e(472786),
                                  t.e(689389),
                                  t.e(664981),
                                  t.e(60086),
                                  t.e(622324),
                                  t.e(500823),
                                  t.e(3131),
                                  t.e(305557),
                                  t.e(321640),
                                  t.e(938579),
                                  t.e(27773),
                                  t.e(830221),
                                  t.e(825486),
                                  t.e(363618),
                                  t.e(36227),
                                  t.e(928662),
                                  t.e(374758),
                                  t.e(144141),
                                  t.e(143549),
                                  t.e(260218),
                                  t.e(362422),
                                  t.e(226863),
                                  t.e(427625),
                                  t.e(26617),
                                  t.e(856753),
                                  t.e(154630),
                                  t.e(161104),
                                  t.e(860177),
                                  t.e(284898),
                                  t.e(2329),
                                  t.e(784813),
                                  t.e(831445),
                                  t.e(630582),
                                  t.e(209729),
                                  t.e(93907),
                                  t.e(22921),
                                  t.e(820683),
                                  t.e(944801),
                                  t.e(895855),
                                  t.e(523276),
                                  t.e(235996),
                                  t.e(434691),
                                  t.e(319390),
                                  t.e(848625),
                                  t.e(677101),
                                  t.e(92295),
                                  t.e(789573),
                                  t.e(479710),
                                  t.e(628752),
                                  t.e(28852),
                                  t.e(86169),
                                  t.e(299660),
                                  t.e(834552),
                                  t.e(324761),
                                  t.e(493014),
                                  t.e(458886),
                                  t.e(603808),
                                  t.e(412255),
                                  t.e(33420),
                                  t.e(993103),
                                  t.e(935483),
                                  t.e(948720),
                                  t.e(439480),
                                  t.e(458273),
                                  t.e(94575),
                                  t.e(521574),
                                  t.e(163069),
                                  t.e(175938),
                                  t.e(63340),
                                  t.e(356296),
                                  t.e(732272),
                                  t.e(174016),
                                  t.e(778209),
                                  t.e(24922),
                                  t.e(923934),
                                  t.e(220287),
                                  t.e(945699),
                                  t.e(649520),
                                  t.e(562168),
                                  t.e(896804),
                                  t.e(257776),
                                  t.e(374990),
                                  t.e(414591),
                                  t.e(652111),
                                  t.e(474907),
                                  t.e(807476),
                                  t.e(468783),
                                  t.e(708757),
                                  t.e(401518),
                                  t.e(698547),
                                  t.e(427527),
                                  t.e(24889),
                                  t.e(509468),
                                  t.e(355949),
                                  t.e(241232),
                                  t.e(144989),
                                  t.e(932606),
                                  t.e(411353),
                                  t.e(593020),
                                  t.e(276389),
                                  t.e(603303),
                                  t.e(90085),
                                  t.e(9205),
                                  t.e(141049),
                                  t.e(349644),
                                  t.e(802496),
                                  t.e(334119),
                                  t.e(954289),
                                  t.e(295998),
                                  t.e(854037),
                                  t.e(480945),
                                  t.e(437961),
                                  t.e(678195),
                                  t.e(780611),
                                  t.e(172883),
                                  t.e(201243),
                                  t.e(472789),
                                  t.e(800916),
                                  t.e(522261),
                                  t.e(39038),
                                  t.e(421060),
                                  t.e(169103),
                                  t.e(803191),
                                  t.e(228850),
                                  t.e(867541),
                                  t.e(469853),
                                  t.e(720045),
                                  t.e(901922),
                                  t.e(671367),
                                  t.e(902938),
                                  t.e(568881),
                                  t.e(294607),
                                  t.e(137937),
                                  t.e(702813),
                                  t.e(527687),
                                  t.e(311137),
                                  t.e(78601),
                                  t.e(780407),
                                  t.e(687142),
                                  t.e(350949),
                                  t.e(43358),
                                  t.e(342234),
                                  t.e(81189),
                                  t.e(396325),
                                  t.e(720590),
                                  t.e(68532),
                                  t.e(892759),
                                  t.e(852983),
                                  t.e(760989),
                                  t.e(428367),
                                  t.e(699011),
                                  t.e(200203),
                                  t.e(179745),
                                  t.e(675367),
                                  t.e(973819),
                                  t.e(529570),
                                  t.e(904774),
                                  t.e(672877),
                                  t.e(86293),
                                  t.e(559754),
                                  t.e(188689),
                                  t.e(168768),
                                  t.e(624643),
                                  t.e(124647),
                                  t.e(15428),
                                  t.e(151081),
                                  t.e(93286),
                                  t.e(836150),
                                  t.e(781949),
                                  t.e(275289),
                                  t.e(431714),
                                  t.e(512162),
                                  t.e(866008),
                                  t.e(517149),
                                  t.e(163918),
                                  t.e(888782),
                                  t.e(776793),
                                  t.e(885533),
                                  t.e(84250),
                                  t.e(484974),
                                  t.e(774021),
                                  t.e(697367),
                                  t.e(283799),
                                  t.e(604336),
                                  t.e(742726),
                                  t.e(940248),
                                  t.e(365074),
                                  t.e(24914),
                                  t.e(100126),
                                  t.e(91145),
                                  t.e(332335),
                                  t.e(287358),
                                  t.e(217876),
                                  t.e(598264),
                                  t.e(273937),
                                  t.e(111346),
                                  t.e(963333),
                                  t.e(710014),
                                  t.e(86467),
                                  t.e(724303),
                                  t.e(271217),
                                  t.e(830873),
                                  t.e(662829),
                                  t.e(288688),
                                  t.e(602016),
                                  t.e(339325),
                                  t.e(31366),
                                  t.e(482511),
                                  t.e(53102),
                                  t.e(655552),
                                  t.e(732316),
                                  t.e(717479),
                                  t.e(749736),
                                  t.e(533391),
                                  t.e(897073),
                                  t.e(369501),
                                  t.e(451296),
                                  t.e(407327),
                                  t.e(489949),
                                  t.e(16954),
                                  t.e(639163),
                                  t.e(155971),
                                  t.e(70008),
                                  t.e(74855),
                                  t.e(404374),
                                  t.e(884601),
                                  t.e(795752),
                                  t.e(150200),
                                  t.e(285350),
                                  t.e(775627),
                                  t.e(138042),
                                  t.e(280098),
                                  t.e(897597),
                                  t.e(829961),
                                  t.e(769369),
                                  t.e(966016),
                                  t.e(961531),
                                  t.e(643104),
                                  t.e(146149),
                                  t.e(561622),
                                  t.e(517583),
                                  t.e(655602),
                                  t.e(251273),
                                  t.e(175644),
                                  t.e(998882),
                                  t.e(898358),
                                  t.e(847158),
                                  t.e(378626),
                                  t.e(180149),
                                  t.e(717460),
                                  t.e(461437),
                                  t.e(536478),
                                  t.e(143302),
                                  t.e(44761),
                                  t.e(332009),
                                  t.e(398254),
                                  t.e(428967),
                                  t.e(877999),
                                  t.e(439585),
                                  t.e(404732),
                                  t.e(288685),
                                  t.e(940199),
                                  t.e(154791),
                                  t.e(10622),
                                  t.e(231140),
                                  t.e(911802),
                                  t.e(955861),
                                  t.e(226968),
                                  t.e(660833),
                                  t.e(159617),
                                  t.e(700811),
                                  t.e(924530),
                                  t.e(283166),
                                  t.e(561454),
                                  t.e(549333),
                                  t.e(697116),
                                  t.e(9833),
                                  t.e(725344),
                                  t.e(966598),
                                  t.e(128781),
                                  t.e(632607),
                                  t.e(418545),
                                  t.e(236999),
                                  t.e(703869),
                                  t.e(220803),
                                  t.e(228011),
                                  t.e(426760),
                                  t.e(557267),
                                  t.e(86336),
                                  t.e(528966),
                                  t.e(263587),
                                  t.e(228966),
                                  t.e(204591),
                                  t.e(969743),
                                  t.e(515398),
                                  t.e(996028),
                                  t.e(454588),
                                  t.e(340462),
                                  t.e(608249),
                                  t.e(694138),
                                  t.e(528916),
                                  t.e(414712),
                                  t.e(637479),
                                  t.e(260206),
                                  t.e(735395),
                                  t.e(786128),
                                  t.e(123363),
                                  t.e(269442),
                                  t.e(102698),
                                  t.e(956814),
                                  t.e(850140),
                                  t.e(697585),
                                  t.e(774698),
                                  t.e(132124),
                                  t.e(42972),
                                  t.e(314479),
                                  t.e(292837),
                                  t.e(564526),
                                  t.e(198699),
                                  t.e(484861),
                                  t.e(648165),
                                  t.e(508921),
                                  t.e(434018),
                                  t.e(543267),
                                  t.e(263724),
                                  t.e(727141),
                                  t.e(945651),
                                  t.e(752695),
                                  t.e(889447),
                                  t.e(830224),
                                  t.e(81811),
                                  t.e(611922),
                                  t.e(671250),
                                  t.e(848671),
                                  t.e(393024),
                                  t.e(100284),
                                  t.e(150656),
                                  t.e(79171),
                                  t.e(107970),
                                  t.e(240195),
                                  t.e(139809),
                                  t.e(765198),
                                  t.e(666109),
                                  t.e(668925),
                                  t.e(951705),
                                  t.e(557783),
                                  t.e(413542),
                                  t.e(463686),
                                  t.e(692835),
                                  t.e(955741),
                                  t.e(421225),
                                  t.e(223535),
                                  t.e(405797),
                                  t.e(907280),
                                  t.e(224457),
                                  t.e(387671),
                                  t.e(208862),
                                  t.e(183752),
                                  t.e(145006),
                                  t.e(750179),
                                  t.e(997110),
                                  t.e(666088),
                                  t.e(123721),
                                  t.e(822943),
                                  t.e(249224),
                                  t.e(110805),
                                  t.e(906079),
                                  t.e(802304),
                                  t.e(5877),
                                  t.e(809145),
                                  t.e(157317),
                                  t.e(878741),
                                  t.e(885977),
                                  t.e(791679),
                                  t.e(245553),
                                  t.e(855151),
                                  t.e(483432),
                                  t.e(135338),
                                  t.e(836166),
                                  t.e(444113),
                                  t.e(25159),
                                  t.e(172413),
                                  t.e(51967),
                                  t.e(347754),
                              ]).then(t.bind(t, 437991));
                              e({
                                  guildId: n6.guild_id,
                                  channelId: n6.id,
                                  messageId: n2?.id,
                                  quote: null != n7 && "" !== n7.trim() ? n7 : n2?.content,
                              });
                          },
                      }),
                  })
                : null,
        tN =
            ((ea = (0, nb.WU)(n6.getGuildId(), "message_context_menu")),
            (ec = (0, _.bG)(
                [nE.A, n_.A],
                () => {
                    let e = n_.A.getConversationForMessage(n6.id, n2.id);
                    return null != e && nE.A.hasConversation(n6.id, e) ? e : null;
                },
                [n6.id, n2.id],
            )),
            (eB = a.useCallback(() => {
                null != ec &&
                    (console.log("[ConversationHighlighting]", n_.A.getConversation(ec)),
                    window.open(`https://yap-time.vibeyard.tools/?conversation=${ec}`, "_blank"));
            }, [ec])),
            ea && null != ec
                ? (0, l.jsx)(r.Dr, {
                      id: "view-conversation",
                      label: "View Conversation",
                      leadingAccessory: { type: "icon", icon: nI.ChatIcon },
                      icon: nI.ChatIcon,
                      action: eB,
                  })
                : null),
        tR =
            ((nH = (0, _.bG)([nc.A], () => nc.A.isSpeakingMessage(n6.id, n2.id), [n6, n2])),
            "" === n2.content
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "tts",
                      label: nH ? M.intl.string(M.t.CJ30BP) : M.intl.string(M.t.yGLjXF),
                      leadingAccessory: { type: "icon", icon: nr.ChatSpeakIcon },
                      icon: nr.ChatSpeakIcon,
                      action: () => (nH ? (0, ns.pr)() : (0, ns.kP)(n6, n2)),
                  })),
        tw =
            null == n2.reactions || 0 === n2.reactions.length || (n2.isPoll() && !(0, eK.Gh)(n2))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "reactions",
                      label: M.intl.string(M.t.wikODq),
                      leadingAccessory: { type: "icon", icon: Z.ViewReactionIcon },
                      icon: Z.ViewReactionIcon,
                      action: () =>
                          (0, eq.mM)(async () => {
                              let { default: e } = await Promise.all([t.e(569080), t.e(998186)]).then(
                                  t.bind(t, 112753),
                              );
                              return (n) => (0, l.jsx)(e, { ...n, message: n2 });
                          }),
                  }),
        tO =
            0 ===
            (nq = (function (e) {
                let n = (0, _.bG)([j.default], () => j.default.getId()),
                    { poll: t } = e;
                if (!e.isPoll() || null == t) return x;
                let i = [];
                return (t.expiry.isSameOrBefore(Date.now()) || e.author.id !== n || i.push(0), i);
            })(n2)).length
                ? null
                : (0, l.jsx)(l.Fragment, { children: nq.map((e) => D[e](n2)) }),
        tk = (function (e) {
            let { analyticsLocations: n } = (0, g.Ay)(),
                t = e.interactionMetadata?.authorizing_integration_owners[nj.b.USER_INSTALL],
                i = e.interactionMetadata?.authorizing_integration_owners[nj.b.GUILD_INSTALL],
                o = e.interactionMetadata?.user.id,
                s = (0, _.bG)([ne.default], () => ne.default.getUser(t)),
                c = (0, _.bG)([nN.A], () => nN.A.getGuild(i)),
                d = nL.A.getChannel(e.channel_id),
                u = d?.getGuildId(),
                A = (0, _.bG)([ne.default], () => ne.default.getUser(o));
            if (
                (a.useEffect(() => {
                    null == s && null != t && (0, nx.wz)(t);
                }, [s, t]),
                !(0, nD._)(e))
            )
                return null;
            null == A && (A = new nG.A(e.interactionMetadata?.user));
            let m = null;
            if (null != c) {
                let n = (0, nT.Iv)(c, 18, !0);
                m = (0, l.jsx)(r.Dr, {
                    disabled: !0,
                    iconLeft: () => (0, l.jsx)(nv.Ay, { guild: c, size: nv.Ay.Sizes.MINI }),
                    leadingAccessory: null != n ? { type: "image", src: n } : void 0,
                    id: "integration-owner",
                    label: c.name,
                    subtext: M.intl.formatToPlainString(M.t.ShLXXB, { application: e.author.username }),
                });
            } else
                null != s &&
                    (m = (0, l.jsx)(r.Dr, {
                        action: () =>
                            (0, nC.openUserProfileModal)({
                                userId: s.id,
                                guildId: u,
                                channelId: e.channel_id,
                                sourceAnalyticsLocations: n,
                            }),
                        leadingAccessory: { type: "avatar", src: s.getAvatarURL(u, 18) },
                        id: "integration-owner",
                        label: s.username,
                        iconLeft: () => (0, l.jsx)(nM.A, { user: s, size: nS._3.SIZE_20 }),
                        subtext: M.intl.formatToPlainString(M.t.ShLXXB, { application: e.author.username }),
                    }));
            return (0, l.jsxs)(r.Dr, {
                id: "view-interaction-info",
                label: M.intl.string(M.t.Rjezbz),
                leadingAccessory: { type: "icon", icon: eI.CircleInformationIcon },
                children: [
                    m,
                    null != A
                        ? (0, l.jsx)(r.Dr, {
                              action: () =>
                                  (0, nC.openUserProfileModal)({
                                      userId: A.id,
                                      guildId: u,
                                      channelId: e.channel_id,
                                      sourceAnalyticsLocations: n,
                                  }),
                              leadingAccessory: { type: "avatar", src: A.getAvatarURL(u, 18) },
                              iconLeft: () => (0, l.jsx)(nM.A, { user: A, size: nS._3.SIZE_20 }),
                              id: "interaction-user",
                              label: A.username,
                              subtext: M.intl.string(M.t["04gxNg"]),
                          })
                        : null,
                ],
            });
        })(n2),
        tP = (function (e, n) {
            let { reducedMotion: t } = a.useContext(J.C),
                i = (0, ei.Id)(n),
                o = (0, _.bG)([en.A], () => en.A.can(X.xBc.MANAGE_MESSAGES, n) && i, [n, i]),
                s = e.reactions.reduce(
                    (e, n) =>
                        n.count_details?.vote != null ||
                        null != e.find((e) => (null != e.id && e.id === n.emoji.id) || e.name === n.emoji.name)
                            ? e
                            : [...e, n.emoji],
                    [],
                );
            return !o || null == e.reactions || 0 === e.reactions.length || (e.isPoll() && !(0, eK.Gh)(e))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-emoji-reactions",
                      label: M.intl.string(M.t["zx/e4P"]),
                      leadingAccessory: { type: "icon", icon: eJ.RemoveReactionIcon },
                      color: "danger",
                      children: s.map((i) =>
                          (0, l.jsx)(
                              r.Dr,
                              {
                                  id: `remove-emoji-reactions-${i.name ?? i.id}`,
                                  label: (0, Q.b3)(i),
                                  action: (t) => {
                                      t.shiftKey
                                          ? (0, Y.Jf)(n.id, e.id, i)
                                          : eV.A.show({
                                                title: M.intl.string(M.t["73GqTz"]),
                                                body: M.intl.string(M.t.dmy5bn),
                                                confirmText: M.intl.string(M.t.p89ACt),
                                                confirmVariant: "critical-primary",
                                                cancelText: M.intl.string(M.t.gm1Vej),
                                                onConfirm: () => {
                                                    (0, Y.Jf)(n.id, e.id, i);
                                                },
                                            });
                                  },
                                  leadingAccessory: {
                                      type: "emoji",
                                      emojiId: i.id,
                                      src: null == i.id ? er.Ay.getURL(i.name ?? "") : void 0,
                                      animated: i.animated,
                                  },
                                  icon: (e) => (0, l.jsx)(eW, { ...e, reducedMotionEnabled: t.enabled, emoji: i }),
                                  dontCloseOnActionIfHoldingShiftKey: !0,
                              },
                              i.name ?? i.id,
                          ),
                      ),
                  });
        })(n2, n6),
        tU =
            ((nK = (0, ei.Id)(n6)),
            !(0, _.bG)([en.A], () => en.A.can(X.xBc.MANAGE_MESSAGES, n6) && nK, [n6, nK]) ||
            null == n2.reactions ||
            0 === n2.reactions.length ||
            (n2.isPoll() && !(0, eK.Gh)(n2))
                ? null
                : (0, l.jsx)(r.Dr, {
                      id: "remove-reactions",
                      label: M.intl.string(M.t.ZbtGBm),
                      leadingAccessory: { type: "icon", icon: ez.ReactionMinusIcon },
                      action: function (e) {
                          e.shiftKey
                              ? (0, Y.Go)(n6.id, n2.id)
                              : eV.A.show({
                                    title: M.intl.string(M.t.iz3vYX),
                                    body: M.intl.string(M.t.VpjOCo),
                                    confirmText: M.intl.string(M.t.p89ACt),
                                    confirmVariant: "critical-primary",
                                    cancelText: M.intl.string(M.t.gm1Vej),
                                    onConfirm: () => {
                                        (0, Y.Go)(n6.id, n2.id);
                                    },
                                });
                      },
                      color: "danger",
                  })),
        tB = (0, eh.A)(n2, n6),
        tX =
            ((nz = (0, _.bG)([e5.A], () => e5.A.getGuildId())),
            (nV = (0, e4.Qo)(nz)),
            (0, nn.ul)(n2)
                ? (0, l.jsx)(r.Dr, {
                      id: "report",
                      label: nV ? M.intl.string(M.t.n5EBAJ) : M.intl.string(M.t.GwbdGe),
                      action: () => (0, e7.V2)(n2, "web_message_context_menu"),
                      icon: nV ? e0.ClydeIcon : e8.FlagIcon,
                      leadingAccessory: { type: "icon", icon: nV ? e0.ClydeIcon : e8.FlagIcon },
                      color: "danger",
                  })
                : null),
        tF =
            ((nJ = (0, _.bG)([e6.Ay], () => e6.Ay.get("iar_testing"))),
            (nW = (0, _.bG)([ne.default], () => ne.default.getCurrentUser())),
            (0, nn.ul)(n2) && null != nW && nW.isStaff() && nJ
                ? (0, l.jsx)(r.Dr, {
                      id: "staff-test-message-report",
                      label: "[STAFF] Test Message Report",
                      action: () => (0, e7.Rj)(n2, "web_message_context_menu"),
                      icon: e8.FlagIcon,
                      leadingAccessory: { type: "icon", icon: e8.FlagIcon },
                      color: "danger",
                  })
                : null),
        tH = (function (e) {
            let n = (0, _.bG)([e3.A], () => e3.A.hasReportedMessage(e.channel_id, e.id)),
                t = (0, e9.KB)(e),
                i = t ? [eQ.M.REPORT_TO_MOD_NEW_TAG] : [],
                [a, o] = (0, e1.kn)(i);
            return ((0, e2.l0)(() => {
                t && o(nt.i.AUTO_DISMISS);
            }),
            t)
                ? (0, l.jsx)(r.Dr, {
                      id: "report-to-mod",
                      label: n ? M.intl.string(ni.default["8wsdng"]) : M.intl.string(ni.default["1D+vqy"]),
                      action: () => {
                          (o(nt.i.USER_DISMISS), (0, e7.dy)(e));
                      },
                      icon: e8.FlagIcon,
                      disabled: n,
                      leadingAccessory: { type: "icon", icon: e8.FlagIcon },
                      badge: a === eQ.M.REPORT_TO_MOD_NEW_TAG ? "new" : void 0,
                      color: "danger",
                  })
                : null;
        })(n2),
        tq = (0, eG.A)({ type: n3, id: n9, name: n4 }),
        tK = (function (e, n, t, i) {
            let l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
                o = a.useMemo(
                    () => ("" !== l ? null : null != e ? (0, eT.A)(e) : (0, eT.H)(n.embeds, t, i)),
                    [e, n.embeds, t, i, l],
                ),
                r = null != o && (0, ev.q)("MessageContextMenu");
            return (0, eC.A)(r ? o : null);
        })(n1, n2, tn ?? te, n5, n7),
        tz = (function (e, n) {
            let { perGuildMaxCount: t } = w.i$[q],
                { isLoading: i, saveRule: o, errorMessage: s } = (0, O.S)(),
                { createNewEditingRule: d } = (0, O.U)(),
                [u, g] = a.useState(!1),
                [A, m] = (0, R.H6)(n),
                { rulesByTriggerType: f, updateRule: p } = (0, R.wP)(n),
                y = a.useMemo(() => f[q] ?? [], [f]),
                h = 0 === y.length,
                I = t > y.length && !h;
            if (!a.useMemo(() => (0, k.i_)(n), [n]) || null == e || 0 === e.length || null == n) return null;
            let E = e.split(" "),
                b = E.length;
            try {
                (0, N.wk)(E, 1e3);
            } catch (e) {
                return null;
            }
            function _() {
                null == e ||
                    (null != n &&
                        ((0, c.Z_)(),
                        B.A.open(n, X.BEX.GUILD_AUTOMOD),
                        setTimeout(() => {
                            d(n, q, { triggerMetadata: { keywordFilter: [e], regexPatterns: [], allowList: [] } });
                        }, 400)));
            }
            let j = (0, l.jsx)(r.Dr, { id: "automod-rules-loading", label: M.intl.string(M.t.ZTNur7) });
            return (
                A ||
                    (j = (0, l.jsxs)(l.Fragment, {
                        children: [
                            h &&
                                (0, l.jsx)(r.Dr, {
                                    id: "add-first-rule",
                                    label: M.intl.string(M.t.f72Zqb),
                                    action: _,
                                    disabled: i,
                                }),
                            y.map((n) => {
                                let t = (0, w.J6)(q).reduce((e, t) => {
                                    let i = n.actions.find((e) => {
                                        let { type: n } = e;
                                        return t === n;
                                    });
                                    if (null == i) return e;
                                    let l = (0, P.x)(t, i);
                                    return e + `, ${l?.headerText}`;
                                }, "");
                                return (0, l.jsx)(
                                    r.iD,
                                    {
                                        id: n.id,
                                        label: n.name,
                                        subtext: (0, l.jsx)(G.E, {
                                            color: "text-muted",
                                            className: H.XX,
                                            variant: "body-xs/normal",
                                            children: t.slice(2),
                                        }),
                                        group: "automod-rule-selection",
                                        checked: !1,
                                        disabled: i,
                                        action: () =>
                                            (async function (n) {
                                                if (null == e || ((0, c.Z_)(), !(await (0, U.Zy)(n.name, e)))) return;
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
                                                        ? (0, T.P0)({
                                                              text: M.intl.string(M.t.wH6L0r),
                                                              variant: "critical",
                                                          })
                                                        : (0, T.P0)({
                                                              text: M.intl.string(M.t["0rdYm2"]),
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
                                            label: M.intl.string(M.t["0K5jDE"]),
                                            action: _,
                                            disabled: i,
                                        }),
                                    ],
                                }),
                        ],
                    })),
                (0, l.jsx)(r.Dr, {
                    id: "guild-automod-add-selection",
                    label: M.intl.formatToPlainString(M.t.Kkjv1m, { keywordCount: b }),
                    leadingAccessory: { type: "icon", icon: L.ShieldIcon },
                    onFocus: function () {
                        u || (g(!0), m());
                    },
                    children: j,
                })
            );
        })(n7, n6.getGuildId()),
        tV = (0, y.A)(tt, n2, {
            shouldHideMediaOptions: tu,
            contentType: n1?.contentType,
            originalContentType: n1?.originalContentType,
        }),
        tJ =
            ((nZ = (0, nO.Fg)(n2)),
            (n$ = null != n1 && (0, nO.qo)({ type: nw.D.GenericMedia, media: n1 }, nZ)),
            null != n1 && n$
                ? (0, l.jsx)(
                      r.Dr,
                      {
                          id: "report-image-false-positive",
                          label: M.intl.string(M.t.ZH7P2h),
                          action: function () {
                              null != n1 &&
                                  (0, eq.mM)(async () => {
                                      let { default: e } = await t(652442);
                                      return (n) =>
                                          (0, l.jsx)(e, {
                                              channelId: n2.channel_id,
                                              messageId: n2.id,
                                              mediaItemUrl: n1.url,
                                              ...n,
                                          });
                                  });
                          },
                          leadingAccessory: { type: "icon", icon: nR.ImageWarningIcon },
                          icon: nR.ImageWarningIcon,
                      },
                      "report-image-false-positive",
                  )
                : null),
        tW =
            ((nY = n2.getContentMessage()),
            (0, eR.Lt)(nY.flags, X.pr7.IS_VOICE_MESSAGE) && 0 !== nY.attachments.length
                ? (0, l.jsx)(r.Dr, {
                      id: "save-voice-message-audio",
                      label: M.intl.string(M.t.vbAEaA),
                      leadingAccessory: { type: "icon", icon: nk.DownloadIcon },
                      icon: nk.DownloadIcon,
                      action: () => {
                          let e = (0, nP.XW)(nY.attachments[0].url);
                          (0, nU.h)({ href: e });
                      },
                  })
                : null),
        tZ =
            ((n = { shouldHideMediaOptions: tu }),
            (nQ = n1?.url ?? ""),
            (n0 = (0, _.bG)([nB.Ay], () => nB.Ay.isVideoStatsEnabled(nQ))),
            (n8 = a.useCallback(() => {
                "" !== nQ && (0, nB.FM)(nQ);
            }, [nQ])),
            null != n1 && (0, nX.XB)(n1.contentType) && n?.shouldHideMediaOptions !== !0
                ? (0, l.jsx)(r.sL, {
                      id: "video-stats-for-nerds",
                      label: "Stats for Nerds",
                      leadingAccessory: { type: "icon", icon: eI.CircleInformationIcon },
                      checked: n0,
                      action: n8,
                  })
                : null),
        t$ = (0, h.A)(n5 ?? te, ti, n2, { shouldHideMediaOptions: tu }),
        tY = (0, f.A)({ id: n2.id, label: M.intl.string(M.t.zBoHlf), shiftId: `${n2.channel_id}-${n2.id}` }),
        tQ = (0, f.A)({ id: tl, label: M.intl.string(nF.default["nm/zuU"]) }),
        t0 = (function (e) {
            let { messageId: n, itemId: t, type: i, imageSrc: o } = e,
                s = el.Q_.useSetting(),
                c = a.useCallback(() => {
                    (0, ey.C)(n);
                }, [n]),
                d = a.useCallback(() => {
                    null != t && (0, ey.C)(t);
                }, [t]),
                u = a.useCallback(() => {
                    null != o && (0, ey.C)(o);
                }, [o]),
                g = a.useCallback(() => {
                    null != o && (0, eS.A)(o);
                }, [o]),
                A = "sticker" === i;
            if (!s || !ey.p5 || ("emoji" !== i && !A) || null == t) return null;
            let m = A ? M.intl.string(M.t.SJ3249) : M.intl.string(M.t.Ap2oVy),
                f = A ? M.intl.string(M.t.B1ubHx) : M.intl.string(M.t.cIoudn),
                p = A ? M.intl.string(M.t["qAEi+C"]) : M.intl.string(M.t.gDAM2n);
            return (0, l.jsxs)(r.Dr, {
                id: "message-details",
                label: M.intl.string(M.t.IqqJNI),
                leadingAccessory: { type: "icon", icon: eI.CircleInformationIcon },
                children: [
                    (0, l.jsx)(r.Dr, {
                        id: "copy-message-id",
                        label: M.intl.string(M.t.zBoHlf),
                        action: c,
                        leadingAccessory: { type: "icon", icon: eE.IdIcon },
                    }),
                    (0, l.jsx)(r.Dr, {
                        id: "copy-item-id",
                        label: m,
                        action: d,
                        leadingAccessory: { type: "icon", icon: eE.IdIcon },
                    }),
                    null != o &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)(r.Dr, {
                                    id: "copy-image-link",
                                    label: f,
                                    action: u,
                                    leadingAccessory: { type: "icon", icon: eb.LinkIcon },
                                }),
                                (0, l.jsx)(r.Dr, {
                                    id: "open-image-link",
                                    label: p,
                                    action: g,
                                    leadingAccessory: { type: "icon", icon: e_.BrowserIcon },
                                    trailingIndicator: { type: "icon", icon: ej.LinkExternalSmallIcon },
                                }),
                            ],
                        }),
                ],
            });
        })({ messageId: n2.id, itemId: n9, type: n3, imageSrc: te }),
        t8 = (0, l.jsxs)(r.rX, { children: [t0 ?? tY, tQ] }),
        t2 = (0, l.jsxs)(r.rX, { children: [tq, tK, tz, tV, tJ, tW, tZ] });
    return (0, l.jsxs)(s.W, {
        "data-menu-migrated": !0,
        navId: tc,
        onClose: ts,
        "aria-label": td,
        onSelect: tA,
        children: [
            (0, l.jsx)(r.rX, { children: tf }),
            (0, l.jsx)(r.rX, { children: tp }),
            (0, l.jsxs)(r.rX, { children: ["" === n7 ? tm : null, ty, tw] }),
            (0, l.jsxs)(r.rX, { children: [th, tI, tE, tb] }),
            tL,
            (0, l.jsxs)(r.rX, { children: [t_, tj, tS, tx, tM, tD, tv, tC, tT, tG, tN, tR, tO, tk] }),
            (0, l.jsxs)(r.rX, { children: [tP, tU, tB, ta && tX, ta && tF, tH] }),
            t8,
            t2,
            null == t0 && (0, l.jsx)(r.rX, { children: t$ }),
        ],
    });
}
