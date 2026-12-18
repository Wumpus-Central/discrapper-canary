var r = n(477900);
n(582128);
var o = n(503698),
    a = n.n(o),
    i = n(646514);
if (221552 == n.j) var l = n(406810);
if (221552 == n.j) var s = n(789645);
if (221552 == n.j) var _ = n(933832);
if (221552 == n.j) var c = n(22231);
var d = n(812993);
if (221552 == n.j) var p = n(565787);
if (221552 == n.j) var u = n(81466);
if (221552 == n.j) var m = n(451394);
if (221552 == n.j) var g = n(31300);
if (221552 == n.j) var h = n(428689);
if (221552 == n.j) var x = n(983851);
if (221552 == n.j) var C = n(323384);
if (221552 == n.j) var f = n(152367);
var b = n(513461),
    v = n(791606),
    A = n(260727);
function I() {
    return (0, r.jsx)(d.fk, { icon: (0, p.k)(v.A), disableColor: !0, className: A.yk });
}
function y(e) {
    let t,
        {
            audio: n,
            video: r,
            screenshare: o,
            isCurrentUserConnected: a,
            liveStage: i,
            activeEvent: l,
            activity: s,
        } = e;
    if (l) t = u.CalendarIcon;
    else if (i) t = m.StageIcon;
    else if (o) t = g.ScreenIcon;
    else if (r) t = h.VideoIcon;
    else if (n) t = x.VoiceNormalIcon;
    else {
        if (!s) return null;
        t = C.AppsIcon;
    }
    return k({ icon: t, isCurrentUserConnected: a });
}
function k(e) {
    let { icon: t, color: n, isCurrentUserConnected: o, className: i } = e;
    return (0, r.jsx)(d.fk, {
        icon: t,
        className: a()(A.bG, i, { [A.gB]: o }),
        ...(null == n ? { disableColor: !0 } : { color: n }),
    });
}
n.d(
    t,
    {},
    {
        eW: function (e) {
            let { guildJoinRequestStatus: t } = e,
                [n, r] = (function (e) {
                    switch (e) {
                        case b.B5.SUBMITTED:
                            return [void 0, l.ClockIcon];
                        case b.B5.REJECTED:
                            return [i.A.unsafe_rawColors.RED_400.css, s.XSmallIcon];
                        case b.B5.APPROVED:
                            return [i.A.unsafe_rawColors.GREEN_360.css, _.CheckmarkLargeIcon];
                        default:
                            return [void 0, c.PencilIcon];
                    }
                })(t);
            return k({ icon: r, color: n });
        },
        em: I,
        hP: function (e) {
            let { unavailable: t, conjureWorking: n, mediaState: r } = e;
            return t ? I() : n ? k({ icon: f.MagicWandIcon, className: A.lE }) : null != r ? y(r) : void 0;
        },
        oi: y,
        wN: function (e, t, n, o) {
            return (0, r.jsx)(d.hV, { count: e, color: t, "aria-hidden": n, style: o });
        },
    },
);
