n.d(t, { A: () => eK });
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
    U = n(792996),
    G = n(49999),
    w = n(615939);
function F(e) {
    let t,
        { variant: n, targetElementRef: l, onDismiss: i } = e,
        { analyticsLocations: r } = (0, D.Ay)(),
        o = a.useCallback(() => {
            i(G.i.USER_DISMISS);
        }, [i]),
        c = a.useCallback(
            (e) => {
                ("user:explicit" === e || "user:escape" === e) && i(G.i.USER_DISMISS);
            },
            [i],
        ),
        d = a.useCallback(() => {
            ((0, L.Dr)(b.M.ECLAIR_ANNOUNCEMENT),
                i(G.i.TAKE_ACTION),
                (0, k.A)({ subscriptionTier: T.pe.TIER_0, analyticsLocations: r }));
        }, [i, r]),
        { title: u, body: h } =
            ((t = (0, P.Xq)(T.ks / 1024, { useKibibytes: !0, useSpace: !1 })),
            n === N.SUBSCRIBER
                ? {
                      title: U.intl.formatToPlainString(O.default.BZm6pe, { maxSize: t }),
                      body: U.intl.formatToPlainString(O.default.IEqWmf, { maxSize: t }),
                  }
                : {
                      title: U.intl.string(O.default.p7a7oc),
                      body: U.intl.formatToPlainString(O.default.Z8GK4c, { maxSize: t }),
                  }),
        m =
            n === N.SUBSCRIBER
                ? { text: U.intl.string(U.t["NX+WJN"]), onClick: o }
                : { text: U.intl.string(U.t["9CM5v9"]), variant: "expressive", icon: R.NitroWheelIcon, onClick: d };
    return (0, s.jsx)(M.A, {
        targetElementRef: l,
        graphic: { type: "image", src: w.A, aspectRatio: "6/4" },
        badge: { type: "beta", variant: "primary" },
        position: "top",
        align: "left",
        caretConfig: { align: "start" },
        shouldShow: !0,
        size: "md",
        title: u,
        body: h,
        onRequestClose: c,
        actions: [m],
    });
}
let H = b.M.SCHEDULED_MESSAGES_DRAFT_COACHMARK;
var B = n(566908),
    K = n(474218);
function V(e) {
    let { targetElementRef: t, onDismiss: n } = e;
    return (0, s.jsx)(M.A, {
        targetElementRef: t,
        gradientColor: "purple",
        position: "top",
        align: "left",
        shouldShow: !0,
        scrollBehavior: "close",
        caretConfig: { align: "start" },
        onRequestClose: () => n(G.i.USER_DISMISS),
        title: U.intl.string(U.t.ZT58S4),
        body: [U.intl.format(U.t.A2yQnt, {})],
        actions: [{ text: U.intl.string(U.t["NX+WJN"]), onClick: () => n(G.i.USER_DISMISS) }],
        graphic: { type: "image", src: K.A },
    });
}
var z = n(406704),
    W = n(253932),
    q = n(951260),
    $ = n(74477),
    Z = n(87207),
    J = n(629016),
    X = n(576705),
    Y = n(894768),
    Q = n(203982),
    ee = n(723702),
    et = n(518960),
    en = n(243185),
    el = n(477782),
    ei = n(177953),
    es = n(950305),
    ea = n(165862),
    er = n(308368),
    eo = n(211401),
    ec = n(500049),
    ed = n(551640),
    eu = n(970244),
    eh = n(7909),
    em = n(780057),
    eg = n(747926),
    ep = n(709372),
    eA = n(841817),
    ef = n(129230),
    eC = n(453771),
    eE = n(408018);
n(321073);
var ex = n(350835),
    eI = n(646514),
    eS = n(81369),
    ey = n(176781),
    eb = n(523056),
    e_ = n(642846),
    ev = n(323384),
    ej = n(111219),
    eT = n(835723),
    eN = n(39623),
    eM = n(365809),
    eR = n(831544),
    eD = n(152367),
    ek = n(55730),
    eL = n(47167),
    eP = n(994500),
    eO = n(652215),
    eU =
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
    eG = n(412136);
let ew = /(.*)```(\w+)\n(.*)```(.*)/s;
function eF(e) {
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
        f = (0, eu.s)({ channel: t }),
        C = (0, c.bG)([em.A], () => em.A.isInProgress()),
        E = (0, ep.wX)();
    function x() {
        (0, eg.Tv)(t, void 0, "Plus Button");
    }
    function I() {
        (ef.default.track(eO.HAw.CHANNEL_ATTACH_MENU_USE_APPS_CLICKED), m("/", (0, eE.x7)("/")));
    }
    function S() {
        (ef.default.track(eO.HAw.CHANNEL_ATTACH_MENU_USE_APPS_CLICKED), eo.R(ec.s4.TEXT, p, void 0, t.id));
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
            { modalKey: eG.sm },
        );
    }
    function _() {
        let e = h,
            n = "txt",
            l = "",
            i = h.match(ew);
        (null != i && ((l = i[1]), (n = i[2]), (e = i[3]), (l += i[4])),
            (0, et.R)([(0, eC.VE)(new Blob([e], { type: "text/plain" }), `message.${n}`, "text/plain")], t, u),
            Q._.dispatchToLastSubscribed(eO.jej.CLEAR_TEXT),
            "" !== l && Q._.dispatchToLastSubscribed(eO.jej.INSERT_TEXT, { plainText: l }));
    }
    return (
        a.useEffect(() => {
            ef.default.track(eO.HAw.OPEN_POPOUT, { type: "Send Attachment", channel_id: t.id, guild_id: t.guild_id });
        }, [t.guild_id, t.id]),
        (0, s.jsx)(ea.W, {
            "data-menu-migrated": !0,
            onSelect: o,
            navId: "channel-attach",
            onClose: r,
            "aria-label": U.intl.string(U.t.Xm41aV),
            children: l.map(function (e) {
                switch (e.type) {
                    case eU.UPLOAD_A_FILE:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "upload-file",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: i,
                            },
                            "upload-file",
                        );
                    case eU.UPLOAD_TEXT_AS_FILE:
                        if ("" === h) return null;
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "upload-text-as-file",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: _,
                            },
                            "upload-text-as-file",
                        );
                    case eU.CLIPS:
                        return (0, s.jsx)(
                            el.Dr,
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
                    case eU.POLL:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "poll",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: b,
                            },
                            "poll",
                        );
                    case eU.INVITE_TO_PLAY_GAME:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "play",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void er.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eO.xL.JOIN,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "play",
                        );
                    case eU.INVITE_TO_LISTEN:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "listen",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void er.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eO.xL.LISTEN,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "listen",
                        );
                    case eU.INVITE_TO_WATCH:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "watch",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => {
                                    var n;
                                    return (
                                        (n = e.activity),
                                        void er.A.sendActivityInvite({
                                            channelId: t.id,
                                            type: eO.xL.WATCH,
                                            activity: n,
                                            location: A[A.length - 1],
                                        })
                                    );
                                },
                            },
                            "watch",
                        );
                    case eU.CREATE_THREAD:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "THREAD",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: x,
                            },
                            "THREAD",
                        );
                    case eU.SLASH_COMMAND:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "SLASH_COMMAND",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: I,
                            },
                            "SLASH_COMMAND",
                        );
                    case eU.APP_LAUNCHER:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "APP_LAUNCHER",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: S,
                            },
                            "APP_LAUNCHER",
                        );
                    case eU.SCHEDULED_MESSAGE:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "scheduled_message",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => (0, eu.e0)({ channel: t, entryPoint: ed.t.ATTACH_MENU }),
                                children: f,
                            },
                            "scheduled_message",
                        );
                    case eU.SUMMARIZE_THREAD:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "summarize_thread",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                action: () => eh.A.summarizeThread(t),
                                loading: C,
                                disabled: C,
                                children: C
                                    ? null
                                    : (0, s.jsxs)(s.Fragment, {
                                          children: [
                                              (0, s.jsx)(
                                                  el.Dr,
                                                  {
                                                      id: "summarize_thread_for_everyone",
                                                      label: U.intl.string(U.t.eCzSdd),
                                                      iconLeft: ei.GroupIcon,
                                                      leadingAccessory: { type: "icon", icon: ei.GroupIcon },
                                                      action: () => eh.A.summarizeThread(t, !1),
                                                  },
                                                  "summarize_thread_for_everyone",
                                              ),
                                              (0, s.jsx)(
                                                  el.Dr,
                                                  {
                                                      id: "summarize_thread_for_me",
                                                      label: U.intl.string(U.t["HOe+Hq"]),
                                                      iconLeft: es.UserIcon,
                                                      leadingAccessory: { type: "icon", icon: es.UserIcon },
                                                      action: () => eh.A.summarizeThread(t),
                                                  },
                                                  "summarize_thread_for_me",
                                              ),
                                          ],
                                      }),
                            },
                            "summarize_thread",
                        );
                    case eU.RECORD_VOICE_MESSAGE:
                        return (0, s.jsx)(
                            el.Dr,
                            {
                                id: "record_voice_message",
                                label: e.display,
                                iconLeft: e.icon,
                                leadingAccessory: { type: "icon", icon: e.icon },
                                disabled: E,
                                action: () => {
                                    (0, eA.K3)(t.id);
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
var eH = n(696016),
    eB = n(657851);
let eK = a.memo(function (e) {
    let {
            className: t,
            channel: l,
            draftType: i,
            editorTextContent: r,
            setValue: M,
            canOnlyUseTextCommands: R,
            chatInputType: D,
        } = e,
        k = (0, q.n)("ChannelAttachButton"),
        L = (0, c.bG)([g.Ay], () => g.Ay.isAppsButtonEnabled),
        P = (0, S.Us)(),
        O = a.useRef(null),
        w = a.useRef(null),
        K = (0, c.bG)([Y.A], () => Y.A.getActivities()),
        el = (0, E.E)(),
        ei = (0, c.yK)([C.Ay], () => C.Ay.getNewClipIds()),
        es = (0, c.yK)(
            [J.A],
            () => (l.type === eO.rbe.DM ? K.filter((e) => !J.A.getParty(e.party?.id)?.has(l.getRecipientId())) : K),
            [K, l],
        ),
        { onShareClick: ea } = (0, I.A)(l.id),
        er = (0, c.bG)([C.Ay], () => C.Ay.hasClips()),
        [eo, ec] = a.useState(null),
        ed = (0, f.sw)() && (el || er),
        eu = l.isPrivate(),
        eh = (0, c.bG)([X.A], () => eu || (X.A.can(eO.xBc.ATTACH_FILES, l) && X.A.can(eO.xBc.SEND_MESSAGES, l)));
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
            { modalKey: eH.nm },
        ),
            ec(null));
    }
    a.useEffect(() => {
        let e = (e) => {
            let { channelId: t } = e;
            t === l.id && O.current?.activateUploadDialogue();
        };
        return (
            Q._.subscribe(eO.jej.UPLOAD_FILE, e),
            () => {
                Q._.unsubscribe(eO.jej.UPLOAD_FILE, e);
            }
        );
    });
    let eg = (0, z.n)(l),
        ep = (0, z.Tb)(l),
        eA = !W.D_.useSetting() && !(0, ee.Ct)() && null != window.ResizeObserver,
        ef = (0, A.f)(l),
        eC = (0, y.I7)(l ?? void 0),
        eE = (0, B.vK)(l),
        eU = (0, p.b)(),
        eG = (0, Z.A)(l, D),
        { enabled: ew } = $.A.useConfig({ location: $.R }),
        eK = (function (e) {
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
                    (p.push({ type: "UPLOAD_A_FILE", icon: eS.FileUpIcon, display: U.intl.string(U.t["d3+iYs"]) }),
                    p.push({
                        type: "UPLOAD_TEXT_AS_FILE",
                        icon: eS.FileUpIcon,
                        display: U.intl.string(U.t["G9s+EM"]),
                    })),
                s &&
                    t &&
                    d !== eO.BRT.POPOUT &&
                    d !== eO.BRT.OVERLAY &&
                    p.push({
                        type: "CLIPS",
                        icon: ey.ClipsIcon,
                        display: U.intl.string(U.t.o034cv),
                        badgeVal: o,
                        badgeColor: eI.A.colors.BACKGROUND_BRAND.css,
                    }),
                n && p.push({ type: "CREATE_THREAD", icon: eb.ThreadPlusIcon, display: U.intl.string(U.t.rBIGBL) }),
                c && p.push({ type: "POLL", icon: e_.PollsIcon, display: U.intl.string(U.t.Flr51u) }),
                l &&
                    i &&
                    (m
                        ? p.push({ type: "SLASH_COMMAND", icon: ev.AppsIcon, display: U.intl.string(U.t.Bbvp6G) })
                        : p.push({ type: "APP_LAUNCHER", icon: ev.AppsIcon, display: U.intl.string(U.t.hSQgW9) })),
                r.forEach((e) => {
                    !(0, ek.A)(e, eO.jUm.EMBEDDED) &&
                        (e.type === ex.$.PLAYING &&
                            (0, ek.A)(e, eO.jUm.JOIN) &&
                            p.push({
                                type: "INVITE_TO_GAME",
                                icon: ej.DpadIcon,
                                display: U.intl.formatToPlainString(U.t["KHLo+F"], {
                                    channel: (0, eL.m1)(a, v.default, eP.A, !0),
                                    game: null != e ? e.name : "",
                                }),
                                activity: e,
                            }),
                        e.type === ex.$.LISTENING &&
                            (0, ek.A)(e, eO.jUm.SYNC) &&
                            p.push({
                                type: "INVITE_TO_LISTEN",
                                icon: eT.UserPlayIcon,
                                display: U.intl.formatToPlainString(U.t.I479px, {
                                    channel: (0, eL.m1)(a, v.default, eP.A, !0),
                                    name: null != e ? e.name : "",
                                }),
                                activity: e,
                            }),
                        e.type === ex.$.WATCHING &&
                            (0, ek.A)(e, eO.jUm.SYNC) &&
                            p.push({
                                type: "INVITE_TO_WATCH",
                                icon: eN.EyeIcon,
                                display: U.intl.formatToPlainString(U.t["EvCP/g"], {
                                    channel: (0, eL.m1)(a, v.default, eP.A, !0),
                                    name: null != e ? e.name : "",
                                }),
                                activity: e,
                            }));
                }),
                u &&
                    p.push({
                        type: "SCHEDULED_MESSAGE",
                        icon: eM.CalendarPlusIcon,
                        display: U.intl.string(U.t["3+ii4F"]),
                    }),
                g &&
                    p.push({
                        type: "RECORD_VOICE_MESSAGE",
                        icon: eR.MicrophoneIcon,
                        display: U.intl.string(U.t.lwy6aX),
                    }),
                a.isThread() &&
                    h &&
                    p.push({ type: "SUMMARIZE_THREAD", icon: eD.MagicWandIcon, display: U.intl.string(U.t.EXfguE) }),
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
            canSummarizeThreads: eU,
            isAppsButtonEnabled: !k || L,
            canRecordVoiceMessage: eG && ew,
        }),
        { isCoachmarkVisible: eV, dismissCoachmark: ez } = (function (e) {
            let { isEligible: t } = e,
                [n, l] = (0, _.kn)(t ? [H] : []);
            return { isCoachmarkVisible: n === H, dismissCoachmark: l };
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
    if (0 === eK.length) return null;
    let e$ = (0, s.jsx)(u.PlusLargeIcon, { size: "refresh_sm", color: "currentColor", colorClass: eB.dW }),
        eZ = (0, s.jsx)(h.Y, {
            targetElementRef: w,
            shouldShow: null != eo,
            animation: h.Y.Animation.NONE,
            align: "left",
            position: "top",
            positionKey: eo ?? "null",
            onRequestOpen: () => {
                (ec("attachMenu"), eV && ez(G.i.TAKE_ACTION), null != eW && eq(G.i.TAKE_ACTION));
            },
            onRequestClose: () => {
                (0, d.ue)() || ec(null);
            },
            renderPopout: (e) => {
                if ("attachMenu" === eo)
                    return (0, s.jsx)(eF, {
                        ...e,
                        onClose: () => ec(null),
                        options: eK,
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
                (0, s.jsx)(en.A, {
                    ref: w,
                    className: o()(eB.g$, t),
                    childClassName: eB.wh,
                    isActive: !1,
                    "aria-label": U.intl.string(U.t.d56gCa),
                    onDoubleClick: eh ? () => O.current?.activateUploadDialogue() : void 0,
                    "aria-haspopup": "menu",
                    ...e,
                    children: e$,
                }),
        });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                className: eB.EJ,
                children: (0, s.jsx)(m.A, {
                    ref: O,
                    onChange: function (e) {
                        var t, n;
                        ((t = e.currentTarget.files),
                            null != (n = e.currentTarget.err) && "ETOOLARGE" === n.code
                                ? (0, et.V)(l, [])
                                : (0, et.R)(t, l, i, { requireConfirm: !0, origin: "file_picker" }),
                            Q._.dispatchToLastSubscribed(eO.jej.TEXTAREA_FOCUS),
                            (e.currentTarget.value = ""));
                    },
                    multiple: l.rateLimitPerUser <= 0,
                    tabIndex: -1,
                    "aria-hidden": !0,
                }),
            }),
            (0, s.jsx)("div", { className: eB.Jd, children: eZ }),
            eV && (0, s.jsx)(V, { targetElementRef: w, onDismiss: ez }),
            null != eW && (0, s.jsx)(F, { variant: eW, targetElementRef: w, onDismiss: eq }),
        ],
    });
});
