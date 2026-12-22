let i, r;
n(321073);
var a = n(435558),
    s = n.n(a),
    l = n(855986),
    o = n(73153),
    d = n(652896),
    u = n(616356),
    c = n(46653),
    _ = n(24898),
    E = n(485296),
    f = n(628983),
    A = n(806931);
function h() {
    let e,
        t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    if (null == i) e = null;
    else {
        null != (e = f.A.getSelectedParticipantId(i)) && f.A.isParticipantPoppedOut(i, e) && (e = null);
        let t = u.A.getLastActiveStream(),
            n = null != e ? f.A.getParticipant(i, e) : null;
        if (
            ((n?.type !== A.lp.ACTIVITY && (n?.type !== A.lp.USER || n.voiceState?.selfVideo)) || (e = null),
            null != t && null == e)
        ) {
            let n = f.A.getParticipant(i, (0, d._z)(t))?.id;
            null == n || f.A.isParticipantPoppedOut(i, n) || (e = n);
        }
        if (null == e) {
            let t,
                n,
                a = c.default.getId(),
                s = Date.now(),
                l = [],
                o = [];
            for (let e of f.A.getVideoParticipants(i)) {
                if (e.user.id === a || _.Ay.isLocalVideoDisabled(e.user.id) || f.A.isParticipantPoppedOut(i, e.id))
                    continue;
                l.push(e.user.id);
                let t = E.A.getSpeakingDuration(e.user.id, s);
                0 !== t && o.push({ userId: e.user.id, duration: t });
            }
            for (let { userId: e, duration: i } of o) (null == n || i < n) && ((t = e), (n = i));
            null == (e = t) && (e = null != r && l.includes(r) ? r : l[0]);
        }
    }
    r !== e && ((r = e), t && g.emitChange());
}
let I = s().throttle(h, 300, { trailing: !0 });
function p() {
    return (I(), !1);
}
class m extends l.Ay.Store {
    static displayName = "VideoSpeakerStore";
    initialize() {
        (this.waitFor(f.A, c.default, E.A, u.A, _.Ay), this.syncWith([f.A, u.A], p));
    }
    getSpeaker(e) {
        return (i !== e && ((i = e), (r = null), h(!1)), r ?? c.default.getId());
    }
}
let g = new m(o.h, { AUDIO_SET_LOCAL_VIDEO_DISABLED: p });
n.d(t, {}, { A: g });
