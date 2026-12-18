var i = n(477900),
    l = n(582128),
    a = n(855986),
    s = n(456412),
    r = n(878549),
    o = n(628983),
    c = n(493387),
    d = n(235986),
    u = n(203982),
    p = n(484191),
    h = n(665450),
    A = n(526369),
    m = n(699707),
    g = n(713397),
    x = n(652215),
    C = n(806931),
    f = n(804273);
let I = (0, s.A)((e) => {
    let {
        participants: t,
        filteredParticipants: n,
        selectedParticipant: s,
        participantsVersion: I,
        layout: N,
        onSelectParticipant: E,
        onContextMenuParticipant: y,
        onFullscreenParticipant: j,
        channel: T,
        hasConnectPermission: _,
        className: v,
        inCall: S,
        showParticipants: P = !0,
        width: O,
        height: R,
        idle: L,
        mode: b,
        popoutType: U,
        awaitingRemoteSessionInfo: M,
        callContainerDimensions: w,
    } = e;
    l.useEffect(() => {
        u._.dispatch(x.jej.REMEASURE_TARGET);
    }, [O, R, w.width, w.height]);
    let D = l.useMemo(
            () => n.filter((e) => e.type !== C.lp.ACTIVITY || !e.participants.some((e) => (0, r.S)(e))),
            [n, I],
        ),
        V = (0, a.bG)([o.A], () => o.A.getVoiceParticipantsHidden(T.id), [T.id]);
    if (M?.channelId === T.id) return (0, i.jsx)(h.A, { height: R });
    if (T?.isGuildVocalOrThread() && !S)
        return (0, i.jsx)(p.A, { channel: T, participants: t, hasConnectPermission: _ });
    if (((n = S ? n : t), b === x._Of.VOICE))
        return (0, i.jsx)(c.A, { guildId: T.guild_id, width: O, className: f.Er, participants: t, onContextMenu: y });
    if (null == s) {
        if (0 === n.length) {
            let e = t.length > 0 && !V;
            return (0, i.jsx)(g.A, { channelId: T.id, allPoppedOut: e });
        }
        return (0, i.jsx)(d.A, {
            className: f.HA,
            justify: d.A.Justify.CENTER,
            align: d.A.Align.CENTER,
            children: (0, i.jsx)(A.A, {
                channel: T,
                className: f.g9,
                participants: D,
                totalNumberOfParticipants: t.length,
                onClick: E,
                onDoubleClick: j,
                onContextMenu: y,
                inCall: S,
                popoutType: U,
            }),
        });
    }
    return (0, i.jsx)(m.A, {
        onFullscreenParticipant: j,
        onContextMenuParticipant: y,
        onSelectParticipant: E,
        selectedParticipant: s,
        filteredParticipants: D,
        participants: t,
        popoutType: U,
        className: v,
        idle: L,
        height: R,
        width: O,
        layout: N,
        inCall: S,
        channel: T,
        showParticipants: P,
    });
});
n.d(t, {}, { A: I });
