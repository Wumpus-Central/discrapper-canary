var i = n(196765),
    l = n(873298),
    u = n(253932),
    d = n(287809);
let r = { nickname: void 0, dmsAllowed: !u.Zt.getSetting() };
function o(e) {
    let t = u._Z.getSetting();
    return t !== l.Qd.ACTIVITY_STATUS_ON && (t !== l.Qd.ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS || null == e || !(e > 200));
}
let s = (0, i.v)((e) => ({
    nickname: r.nickname,
    dmsAllowed: r.dmsAllowed,
    showActivity: !0,
    inviteCode: void 0,
    guildId: void 0,
    touched: !1,
    setNickname: (t) => e((e) => ({ ...e, nickname: t, touched: !0 })),
    setDmsAllowed: (t) => e((e) => ({ ...e, dmsAllowed: t, touched: !0 })),
    setShowActivity: (t) => e((e) => ({ ...e, showActivity: t, touched: !0 })),
    setInviteCode: (t) => e((e) => ({ ...e, inviteCode: t, touched: !0 })),
    setGuildId: (t) => e((e) => ({ ...e, guildId: t, touched: !0 })),
    initialize: (t, n, i) =>
        e((e) => ({
            ...e,
            guildSize: t,
            inviteCode: n,
            guildId: i,
            showActivity: o(t),
            dmsAllowed: !u.Zt.getSetting(),
            touched: !1,
        })),
    reset: () =>
        e((e) => ({
            nickname: r.nickname,
            dmsAllowed: r.dmsAllowed,
            showActivity: o(e.guildSize),
            inviteCode: void 0,
            guildId: void 0,
            guildSize: e.guildSize,
            touched: !1,
        })),
}));
n.d(
    t,
    {},
    {
        N9: function () {
            return s.getState().showActivity;
        },
        Z1: function () {
            return s.getState().dmsAllowed;
        },
        dR: function (e, t, n) {
            s.getState().initialize(e, t, n);
        },
        jJ: function () {
            return s.getState().touched;
        },
        lD: s,
        p9: function () {
            return s.getState().inviteCode;
        },
        qO: function () {
            let e = s.getState();
            return e.nickname !== r.nickname || e.dmsAllowed !== r.dmsAllowed || e.showActivity !== o(e.guildSize);
        },
        tJ: function () {
            return s.getState().nickname;
        },
        uE: function () {
            let { nickname: e } = s();
            if (null != e && "" !== e.trim()) return e;
            let t = d.default.getCurrentUser();
            return t?.globalName ?? t?.username ?? "";
        },
        xD: function () {
            return s.getState().guildId;
        },
        xP: function () {
            s.getState().reset();
        },
    },
);
