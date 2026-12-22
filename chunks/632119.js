var i = n(923457),
    r = n(873298),
    a = n(36149),
    s = n(207560),
    l = n(253932),
    o = n(287809);
n(975214);
var d = n(750714);
let u = {
        [d.Je.DISABLED.valueOf()]: r.TO.SHOW,
        [d.Je.NON_FRIENDS.valueOf()]: r.TO.SHOW,
        [d.Je.FRIENDS_AND_NON_FRIENDS.valueOf()]: r.TO.BLOCK,
    },
    c = {
        [d.Je.DISABLED.valueOf()]: r.TO.SHOW,
        [d.Je.NON_FRIENDS.valueOf()]: r.TO.BLOCK,
        [d.Je.FRIENDS_AND_NON_FRIENDS.valueOf()]: r.TO.BLOCK,
    },
    _ = {
        [d.Je.DISABLED.valueOf()]: r.TO.BLUR,
        [d.Je.NON_FRIENDS.valueOf()]: r.TO.BLUR,
        [d.Je.FRIENDS_AND_NON_FRIENDS.valueOf()]: r.TO.BLOCK,
    },
    E = {
        [d.Je.DISABLED.valueOf()]: r.TO.BLUR,
        [d.Je.NON_FRIENDS.valueOf()]: r.TO.BLOCK,
        [d.Je.FRIENDS_AND_NON_FRIENDS.valueOf()]: r.TO.BLOCK,
    };
function f(e) {
    let { setting: t, isDm: n = !1, isFriend: d = !1 } = e;
    if (null != t && t !== r.TO.UNSET_EXPLICIT_CONTENT_REDACTION) return t;
    let f = o.default.getCurrentUser();
    return (0, s.To)(i.p.SENSITIVE_CONTENT) && !(0, a.$8)()
        ? (function (e) {
              let { isDm: t = !1, isFriend: n = !1 } = e;
              return t && !n ? r.TO.BLOCK : r.TO.BLUR;
          })({ isDm: n, isFriend: d })
        : f?.nsfwAllowed === !1
          ? (function (e) {
                let { isDm: t = !1, isFriend: n = !1 } = e;
                if (!t) return r.TO.BLUR;
                let i = l.cj.getSetting();
                return n ? _[i] : E[i];
            })({ isDm: n, isFriend: d })
          : (function (e) {
                let { isDm: t = !1, isFriend: n = !1 } = e;
                if (!t) return r.TO.SHOW;
                let i = l.cj.getSetting();
                return n ? u[i] : c[i];
            })({ isDm: n, isFriend: d });
}
function A(e) {
    let t = e ?? l.Vd.getSetting();
    return {
        explicitContentGuilds: f({ setting: t?.explicitContentGuilds }),
        explicitContentNonFriendDm: f({ setting: t?.explicitContentNonFriendDm, isDm: !0 }),
        explicitContentFriendDm: f({ setting: t?.explicitContentFriendDm, isDm: !0, isFriend: !0 }),
    };
}
n.d(
    t,
    {},
    {
        Bb: _,
        C$: A,
        Jz: function (e) {
            let t = A();
            l.Vd.updateSetting({ ...t, ...e });
        },
        Ys: f,
        fu: E,
    },
);
