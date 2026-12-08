n.d(t, { A: () => eV });
var l,
    i,
    s = n(477900),
    a = n(582128),
    r = n(503698),
    o = n.n(r),
    c = n(855986),
    d = n(192308),
    u = n(663341),
    h = n(265872),
    m = n(307955),
    g = n(775602),
    p = n(147087),
    A = n(167074),
    f = n(734066),
    C = n(419490),
    E = n(572164),
    x = n(111994),
    I = n(352527),
    S = n(267102),
    y = n(969632),
    b = n(554146),
    _ = n(263775),
    v = n(287809),
    j = n(92684),
    T = n(682901),
    N = (((l = {}).SUBSCRIBER = "subscriber"), (l.UPSELL = "upsell"), l),
    M = n(43105),
    R = n(403581),
    D = n(688810),
    k = n(778705),
    L = n(826673),
    P = n(255438),
    O = n(344877),
    U = n(76378),
    G = n(792996),
    w = n(49999),
    F = n(615939);
function H(e) {
    let t,
        { variant: n, targetElementRef: l, onDismiss: i } = e,
        { analyticsLocations: r } = (0, D.Ay)(),
        o = a.useCallback(() => {
            i(w.i.USER_DISMISS);
        }, [i]),
        c = a.useCallback(
            (e) => {
                ("user:explicit" === e || "user:escape" === e) && i(w.i.USER_DISMISS);
            },
            [i],
        ),
        d = a.useCallback(() => {
            ((0, L.Dr)(b.M.ECLAIR_ANNOUNCEMENT),
                i(w.i.TAKE_ACTION),
                (0, k.A)({ subscriptionTier: T.pe.TIER_0, analyticsLocations: r }));
        }, [i, r]),
        { title: u, body: h } =
            ((t = (0, P.Xq)(T.ks / 1024, { useKibibytes: !0, useSpace: !1 })),
            n === N.SUBSCRIBER
                ? {
                      title: G.intl.formatToPlainString(O.default.BZm6pe, { maxSize: t }),
                      body: G.intl.formatToPlainString(O.default.IEqWmf, { maxSize: t }),
                  }
                : {
                      title: G.intl.string(U.default["Uty2/X"]),
                      body: G.intl.formatToPlainString(O.default.Z8GK4c, { maxSize: t }),
                  }),
        m =
            n === N.SUBSCRIBER
                ? { text: G.intl.string(G.t["NX+WJN"]), onClick: o }
                : { text: G.intl.string(G.t["9CM5v9"]), variant: "expressive", icon: R.NitroWheelIcon, onClick: d };
    return (0, s.jsx)(M.A, {
        targetElementRef: l,
        graphic: { type: "image", src: F.A, aspectRatio: "6/4" },
        badge: { type: "beta", variant: "expressive" },
        position: "top",
        align: "left",
        caretConfig: { align: "start" },
        shouldShow: !0,
        size: "md",
        title: u,
        body: h,
        gradientColor: "nitro-pink",
        onRequestClose: c,
        actions: [m],
    });
}
let B = b.M.SCHEDULED_MESSAGES_DRAFT_COACHMARK;
var K = n(566908),
    V = n(474218);
function z(e) {
    let { targetElementRef: t, onDismiss: n } = e;
    return (0, s.jsx)(M.A, {
        targetElementRef: t,
        gradientColor: "purple",
        position: "top",
        align: "left",
        shouldShow: !0,
        scrollBehavior: "close",
        caretConfig: { align: "start" },
        onRequestClose: () => n(w.i.USER_DISMISS),
        title: G.intl.string(G.t.ZT58S4),
        body: [G.intl.format(G.t.A2yQnt, {})],
        actions: [{ text: G.intl.string(G.t["NX+WJN"]), onClick: () => n(w.i.USER_DISMISS) }],
        graphic: { type: "image", src: V.A },
    });
}
var W = n(406704),
    q = n(253932),
    $ = n(951260),
    Z = n(74477),
    J = n(87207),
    X = n(629016),
    Y = n(576705),
    Q = n(894768),
    ee = n(203982),
    et = n(723702),
    en = n(518960),
    el = n(243185),
    ei = n(477782),
    es = n(177953),
    ea = n(950305),
    er = n(165862),
    eo = n(308368),
    ec = n(211401),
    ed = n(500049),
    eu = n(551640),
    eh = n(970244),
    em = n(7909),
    eg = n(780057),
    ep = n(747926),
    eA = n(709372),
    ef = n(841817),
    eC = n(129230),
    eE = n(453771),
    ex = n(408018);
n(321073);
var eI = n(350835),
    eS = n(646514),
    ey = n(81369),
    eb = n(176781),
    e_ = n(523056),
    ev = n(642846),
    ej = n(323384),
    eT = n(111219),
    eN = n(835723),
    eM = n(39623),
    eR = n(365809),
    eD = n(831544),
    ek = n(152367),
    eL = n(55730),
    eP = n(47167),
    eO = n(994500),
    eU = n(652215),
    eG =
        (((i = {}).UPLOAD_A_FILE = "UPLOAD_A_FILE"),
        (i.UPLOAD_TEXT_AS_FILE = "UPLOAD_TEXT_AS_FILE"),
        (i.INVITE_TO_PLAY_GAME = "INVITE_TO_GAME"),
        (i.INVITE_TO_LISTEN = "INVITE_TO_LISTEN"),
        (i.INVITE_TO_WATCH = "INVITE_TO_WATCH"),
        (i.CREATE_THREAD = "CREATE_THREAD"),
        (i.SLASH_COMMAND = "SLASH_COMMAND"),
        (i.APP_LAUNCHER = "APP_LAUNCHER"),
        (i.CLIPS = "CLIPS"),
        (i.POLL = "POLL"),
        (i.ACTIVITY = "ACTIVITY"),
        (i.SCHEDULED_MESSAGE = "SCHEDULED_MESSAGE"),
        (i.SUMMARIZE_THREAD = "SUMMARIZE_THREAD"),
        (i.RECORD_VOICE_MESSAGE = "RECORD_VOICE_MESSAGE"),
        i),
    ew = n(412136);
let eF = /(.*)```(\w+)\n(.*)```(.*)/s;
function eH(e) {
    let {
            channel: t,
            options: l,
            onFileUpload: i,
            onClose: r,
            onSelect: o,
            draftType: u,
            editorTextContent: h,
            setValue: m,
            openClips: g,
            chatInputType: p,
        } = e,
        { analyticsLocations: A } = (0, D.Ay)(),
        f = (0, eh.s)({ channel: t }),
        C = (0, c.bG)([eg.A], () => eg.A.isInProgress()),
        E = (0, eA.wX)();
    function x() {
        (0, ep.Tv)(t, void 0, "Plus Button");
    }
    function I() {
        (eC.default.track(eU.HAw.CHANNEL_ATTACH_MENU_USE_APPS_CLICKED), m("/", (0, ex.x7)("/")));
    }
    function S() {
        (eC.default.track(eU.HAw.CHANNEL_ATTACH_MENU_USE_APPS_CLICKED), ec.R(ed.s4.TEXT, p, void 0, t.id));
    }
    function y() {
        g();
    }
    function b() {
        (0, d.mM)(
            async () => {
                let { default: e } = await Promise.all([n.e(669706), n.e(893019)]).then(n.bind(n, 50518));
                return (n) => (0, s.jsx)(e, { ...n, channel: t });
            },
            { modalKey: ew.sm },
        );
    }
    function _() {
        let e = h,
            n = "txt",
            l = "",
            i = h.match(eF);
        (null != i && ((l = i[1]), (n = i[2]), (e = i[3]), (l += i[4])),
            (0, en.R)([(0, eE.VE)(new Blob([e], { type: "text/plain" }), `message.${n}`, "text/plain")], t, u),
            ee._.dispatchToLastSubscribed(eU.jej.CLEAR_TEXT),
            "" !== l && ee._.dispatchToLastSubscribed(eU.jej.INSERT_TEXT, { plainText: l }));
    }
    return (
        a.useEffect(() => {
            eC.default.track(eU.HAw.OPEN_POPOUT, { type: "Send Attachment", channel_id: t.id, guild_id: t.guild_id });
        }, [t.guild_id, t.id]),
        (0, s.jsx)(er.W, {
            "data-menu-migrated": !0,
            onSelect: o,
            navId: "channel-attach",
            onClose: r,
            "aria-label": G.intl.string(G.t.Xm41aV),
            children: l.map(function (e) {
                switch (e.type) {
                    case eG.UPLOAD_A_FILE:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "upload-file",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: i,
                            },
                            "upload-file",
                        );
                    case eG.UPLOAD_TEXT_AS_FILE:
                        if ("" === h) return null;
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "upload-text-as-file",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: _,
                            },
                            "upload-text-as-file",
                        );
                    case eG.CLIPS:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "clips",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                badge: null != e.badgeVal && e.badgeVal > 0 ? { text: e.badgeVal.toString() } : void 0,
                                action: y,
                            },
                            "clips",
                        );
                    case eG.POLL:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "poll",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: b,
                            },
                            "poll",
                        );
                    case eG.INVITE_TO_PLAY_GAME:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "play",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void eo.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eU.xL.JOIN,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "play",
                        );
                    case eG.INVITE_TO_LISTEN:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "listen",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void eo.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eU.xL.LISTEN,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "listen",
                        );
                    case eG.INVITE_TO_WATCH:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "watch",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void eo.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eU.xL.WATCH,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "watch",
                        );
                    case eG.CREATE_THREAD:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "THREAD",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: x,
                            },
                            "THREAD",
                        );
                    case eG.SLASH_COMMAND:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "SLASH_COMMAND",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: I,
                            },
                            "SLASH_COMMAND",
                        );
                    case eG.APP_LAUNCHER:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "APP_LAUNCHER",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: S,
                            },
                            "APP_LAUNCHER",
                        );
                    case eG.SCHEDULED_MESSAGE:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "scheduled_message",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => (0, eh.e0)({ channel: t, entryPoint: eu.t.ATTACH_MENU }),
                                children: f,
                            },
                            "scheduled_message",
                        );
                    case eG.SUMMARIZE_THREAD:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "summarize_thread",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => em.A.summarizeThread(t),
                                loading: C,
                                disabled: C,
                                children: C
                                    ? null
                                    : (0, s.jsxs)(s.Fragment, {
                                          children: [
                                              (0, s.jsx)(
                                                  ei.Dr,
                                                  {
                                                      id: "summarize_thread_for_everyone",
                                                      label: G.intl.string(G.t.eCzSdd),
                                                      iconLeft: es.GroupIcon,
                                                      leadingAccessory: { type: "icon", icon: es.GroupIcon },
                                                      action: () => em.A.summarizeThread(t, !1),
                                                  },
                                                  "summarize_thread_for_everyone",
                                              ),
                                              (0, s.jsx)(
                                                  ei.Dr,
                                                  {
                                                      id: "summarize_thread_for_me",
                                                      label: G.intl.string(G.t["HOe+Hq"]),
                                                      iconLeft: ea.UserIcon,
                                                      leadingAccessory: { type: "icon", icon: ea.UserIcon },
                                                      action: () => em.A.summarizeThread(t),
                                                  },
                                                  "summarize_thread_for_me",
                                              ),
                                          ],
                                      }),
                            },
                            "summarize_thread",
                        );
                    case eG.RECORD_VOICE_MESSAGE:
                        return (0, s.jsx)(
                            ei.Dr,
                            {
                                id: "record_voice_message",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                disabled: E,
                                action: () => {
                                    (0, ef.K3)(t.id);
                                },
                            },
                            "record_voice_message",
                        );
                    default:
                        return null;
                }
            }),
        })
    );
}
var eB = n(696016),
    eK = n(657851);
let eV = a.memo(function (e) {
    let {
            className: t,
            channel: l,
            draftType: i,
            editorTextContent: r,
            setValue: M,
            canOnlyUseTextCommands: R,
            chatInputType: D,
        } = e,
        k = (0, $.n)("ChannelAttachButton"),
        L = (0, c.bG)([g.Ay], () => g.Ay.isAppsButtonEnabled),
        P = (0, S.Us)(),
        O = a.useRef(null),
        U = a.useRef(null),
        F = (0, c.bG)([Q.A], () => Q.A.getActivities()),
        V = (0, E.E)(),
        ei = (0, c.yK)([C.Ay], () => C.Ay.getNewClipIds()),
        es = (0, c.yK)(
            [X.A],
            () => (l.type === eU.rbe.DM ? F.filter((e) => !X.A.getParty(e.party?.id)?.has(l.getRecipientId())) : F),
            [F, l],
        ),
        { onShareClick: ea } = (0, I.A)(l.id),
        er = (0, c.bG)([C.Ay], () => C.Ay.hasClips()),
        [eo, ec] = a.useState(null),
        ed = (0, f.sw)() && (V || er),
        eu = l.isPrivate(),
        eh = (0, c.bG)([Y.A], () => eu || (Y.A.can(eU.xBc.ATTACH_FILES, l) && Y.A.can(eU.xBc.SEND_MESSAGES, l)));
    function em() {
        ((0, d.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    n.e(277162),
                    n.e(648715),
                    n.e(922095),
                    n.e(19385),
                    n.e(718955),
                    n.e(685611),
                    n.e(553829),
                    n.e(925044),
                    n.e(684439),
                    n.e(865257),
                    n.e(228767),
                    n.e(323079),
                    n.e(906887),
                    n.e(351598),
                    n.e(818499),
                    n.e(225084),
                    n.e(970846),
                    n.e(795807),
                    n.e(583518),
                    n.e(918024),
                    n.e(507406),
                    n.e(472627),
                    n.e(466147),
                    n.e(16954),
                    n.e(501962),
                    n.e(350681),
                    n.e(280559),
                    n.e(156132),
                    n.e(974049),
                    n.e(237715),
                    n.e(895008),
                    n.e(231782),
                    n.e(377683),
                    n.e(698101),
                    n.e(746623),
                    n.e(306270),
                    n.e(159776),
                    n.e(626750),
                    n.e(689160),
                    n.e(827037),
                    n.e(520342),
                    n.e(270933),
                ]).then(n.bind(n, 526452));
                return (t) =>
                    (0, s.jsx)(e, {
                        ...t,
                        channelId: l.id,
                        initialMainLink: x.oH.ALL_CLIPS,
                        picker: { onPick: (e) => ea({ clips: [e] }), action: x.qh.SHARE, allowMultiSelect: !0 },
                    });
            },
            { modalKey: eB.nm },
        ),
            ec(null));
    }
    a.useEffect(() => {
        let e = (e) => {
            let { channelId: t } = e;
            t === l.id && O.current?.activateUploadDialogue();
        };
        return (
            ee._.subscribe(eU.jej.UPLOAD_FILE, e),
            () => {
                ee._.unsubscribe(eU.jej.UPLOAD_FILE, e);
            }
        );
    });
    let eg = (0, W.n)(l),
        ep = (0, W.Tb)(l),
        eA = !q.D_.useSetting() && !(0, et.Ct)() && null != window.ResizeObserver,
        ef = (0, A.f)(l),
        eC = (0, y.I7)(l ?? void 0),
        eE = (0, K.vK)(l),
        ex = (0, p.b)(),
        eG = (0, J.A)(l, D),
        { enabled: ew } = Z.A.useConfig({ location: Z.R }),
        eF = (function (e) {
            let {
                    canAttachFiles: t,
                    canStartThreads: n,
                    useSlate: l,
                    canUseApplicationCommands: i,
                    hasClips: s,
                    channel: a,
                    activities: r,
                    newClipsCount: o,
                    canPostPolls: c,
                    appContext: d,
                    canSendScheduledMessages: u,
                    canSummarizeThreads: h,
                    isAppsButtonEnabled: m,
                    canRecordVoiceMessage: g,
                } = e,
                p = [];
            return (
                t &&
                    (p.push({ type: "UPLOAD_A_FILE", icon: ey.FileUpIcon, display: G.intl.string(G.t["d3+iYs"]) }),
                    p.push({
                        type: "UPLOAD_TEXT_AS_FILE",
                        icon: ey.FileUpIcon,
                        display: G.intl.string(G.t["G9s+EM"]),
                    })),
                s &&
                    t &&
                    d !== eU.BRT.POPOUT &&
                    d !== eU.BRT.OVERLAY &&
                    p.push({
                        type: "CLIPS",
                        icon: eb.ClipsIcon,
                        display: G.intl.string(G.t.o034cv),
                        badgeVal: o,
                        badgeColor: eS.A.colors.BACKGROUND_BRAND.css,
                    }),
                n && p.push({ type: "CREATE_THREAD", icon: e_.ThreadPlusIcon, display: G.intl.string(G.t.rBIGBL) }),
                c && p.push({ type: "POLL", icon: ev.PollsIcon, display: G.intl.string(G.t.Flr51u) }),
                l &&
                    i &&
                    (m
                        ? p.push({ type: "SLASH_COMMAND", icon: ej.AppsIcon, display: G.intl.string(G.t.Bbvp6G) })
                        : p.push({ type: "APP_LAUNCHER", icon: ej.AppsIcon, display: G.intl.string(G.t.hSQgW9) })),
                r.forEach((e) => {
                    !(0, eL.A)(e, eU.jUm.EMBEDDED) &&
                        (e.type === eI.$.PLAYING &&
                            (0, eL.A)(e, eU.jUm.JOIN) &&
                            p.push({
                                type: "INVITE_TO_GAME",
                                icon: eT.DpadIcon,
                                display: G.intl.formatToPlainString(G.t["KHLo+F"], {
                                    channel: (0, eP.m1)(a, v.default, eO.A, !0),
                                    game: null != e ? e.name : "",
                                }),
                                activity: e,
                            }),
                        e.type === eI.$.LISTENING &&
                            (0, eL.A)(e, eU.jUm.SYNC) &&
                            p.push({
                                type: "INVITE_TO_LISTEN",
                                icon: eN.UserPlayIcon,
                                display: G.intl.formatToPlainString(G.t.I479px, {
                                    channel: (0, eP.m1)(a, v.default, eO.A, !0),
                                    name: null != e ? e.name : "",
                                }),
                                activity: e,
                            }),
                        e.type === eI.$.WATCHING &&
                            (0, eL.A)(e, eU.jUm.SYNC) &&
                            p.push({
                                type: "INVITE_TO_WATCH",
                                icon: eM.EyeIcon,
                                display: G.intl.formatToPlainString(G.t["EvCP/g"], {
                                    channel: (0, eP.m1)(a, v.default, eO.A, !0),
                                    name: null != e ? e.name : "",
                                }),
                                activity: e,
                            }));
                }),
                u &&
                    p.push({
                        type: "SCHEDULED_MESSAGE",
                        icon: eR.CalendarPlusIcon,
                        display: G.intl.string(G.t["3+ii4F"]),
                    }),
                g &&
                    p.push({
                        type: "RECORD_VOICE_MESSAGE",
                        icon: eD.MicrophoneIcon,
                        display: G.intl.string(G.t.lwy6aX),
                    }),
                a.isThread() &&
                    h &&
                    p.push({ type: "SUMMARIZE_THREAD", icon: ek.MagicWandIcon, display: G.intl.string(G.t.EXfguE) }),
                p
            );
        })({
            canAttachFiles: eh,
            canStartThreads: eg || ep,
            useSlate: eA,
            hasClips: ed,
            canUseApplicationCommands: !R && ef,
            channel: l,
            activities: es,
            newClipsCount: ei?.length ?? 0,
            canPostPolls: eC,
            appContext: P,
            canSendScheduledMessages: eE,
            canSummarizeThreads: ex,
            isAppsButtonEnabled: !k || L,
            canRecordVoiceMessage: eG && ew,
        }),
        { isCoachmarkVisible: eV, dismissCoachmark: ez } = (function (e) {
            let { isEligible: t } = e,
                [n, l] = (0, _.kn)(t ? [B] : []);
            return { isCoachmarkVisible: n === B, dismissCoachmark: l };
        })({ isEligible: eE }),
        { eclairAnnouncementVariant: eW, dismissEclairAnnouncement: eq } = (function (e) {
            let { isEligible: t, location: n } = e,
                l = (0, c.bG)([v.default], () => {
                    var e;
                    return null == (e = v.default.getCurrentUser()) || e.premiumType === T.PremiumTypes.TIER_2
                        ? null
                        : e.premiumType === T.PremiumTypes.TIER_0
                          ? "subscriber"
                          : "upsell";
                }),
                i = null != l ? (l === N.SUBSCRIBER ? b.M.ECLAIR_ANNOUNCEMENT : b.M.ECLAIR_UPSELL) : null,
                { enabled: s } = j.S.useConfig({ location: n }, { autoTrackExposure: t && null != i }),
                [a, r] = (0, _.kn)(s && t && null != i ? [i] : []);
            return { eclairAnnouncementVariant: null != a ? l : null, dismissEclairAnnouncement: r };
        })({ isEligible: eh && !eV, location: "ChannelAttachButton" });
    if (0 === eF.length) return null;
    let e$ = (0, s.jsx)(u.PlusLargeIcon, { size: "refresh_sm", color: "currentColor", colorClass: eK.dW }),
        eZ = (0, s.jsx)(h.Y, {
            targetElementRef: U,
            shouldShow: null != eo,
            animation: h.Y.Animation.NONE,
            align: "left",
            position: "top",
            positionKey: eo ?? "null",
            onRequestOpen: () => {
                (ec("attachMenu"), eV && ez(w.i.TAKE_ACTION), null != eW && eq(w.i.TAKE_ACTION));
            },
            onRequestClose: () => {
                (0, d.ue)() || ec(null);
            },
            renderPopout: (e) => {
                if ("attachMenu" === eo)
                    return (0, s.jsx)(eH, {
                        ...e,
                        onClose: () => ec(null),
                        options: eF,
                        channel: l,
                        onFileUpload: () => O.current?.activateUploadDialogue(),
                        draftType: i,
                        editorTextContent: r,
                        setValue: M,
                        openClips: em,
                        chatInputType: D,
                    });
                throw Error("Invalid popout type provided");
            },
            children: (e) =>
                (0, s.jsx)(el.A, {
                    ref: U,
                    className: o()(eK.g$, t),
                    childClassName: eK.wh,
                    isActive: !1,
                    "aria-label": G.intl.string(G.t.d56gCa),
                    onDoubleClick: eh ? () => O.current?.activateUploadDialogue() : void 0,
                    "aria-haspopup": "menu",
                    ...e,
                    children: e$,
                }),
        });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                className: eK.EJ,
                children: (0, s.jsx)(m.A, {
                    ref: O,
                    onChange: function (e) {
                        var t, n;
                        ((t = e.currentTarget.files),
                            null != (n = e.currentTarget.err) && "ETOOLARGE" === n.code
                                ? (0, en.V)(l, [])
                                : (0, en.R)(t, l, i, { requireConfirm: !0, origin: "file_picker" }),
                            ee._.dispatchToLastSubscribed(eU.jej.TEXTAREA_FOCUS),
                            (e.currentTarget.value = ""));
                    },
                    multiple: l.rateLimitPerUser <= 0,
                    tabIndex: -1,
                    "aria-hidden": !0,
                }),
            }),
            (0, s.jsx)("div", { className: eK.Jd, children: eZ }),
            eV && (0, s.jsx)(z, { targetElementRef: U, onDismiss: ez }),
            null != eW && (0, s.jsx)(H, { variant: eW, targetElementRef: U, onDismiss: eq }),
        ],
    });
});
