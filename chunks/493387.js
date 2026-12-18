n(321073);
var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(615300),
    o = n(855986),
    c = n(628274),
    d = n(462887),
    u = n(778712),
    p = n(890856),
    h = n(736653),
    A = n(209932),
    m = n(541157),
    g = n(24898),
    x = n(531685),
    C = n(85448),
    f = n(806931),
    I = n(146587),
    N = n(836905),
    E = n(938442),
    y = n(138267);
let j = {
    SCALE_MIN: 0.7,
    SCALE_MAX: 1,
    DURATION_IN: 300,
    DURATION_OUT: 170,
    EASING_IN: r.A.Easing.inOut(r.A.Easing.back()),
    EASING_OUT: r.A.Easing.quad,
};
class T extends l.PureComponent {
    scaleAnimation = new r.A.Value(0);
    spriteAnimation = new r.A.Value(0);
    spriteOpacity = new r.A.Value(0);
    widthAnimation = new r.A.Value(0);
    componentDidMount() {
        this.componentDidAppear();
    }
    componentDidAppear() {
        let { scaleAnimation: e, widthAnimation: t } = this;
        (e.setValue(1), t.setValue(1));
    }
    componentWillEnter(e) {
        let { scaleAnimation: t, widthAnimation: n } = this;
        (t.setValue(0),
            n.setValue(0),
            r.A.parallel([
                r.A.timing(t, { toValue: 1, duration: j.DURATION_IN, easing: j.EASING_IN }),
                r.A.timing(n, { toValue: 1, duration: 200 }),
            ]).start(e));
    }
    componentWillLeave(e) {
        let { scaleAnimation: t, spriteAnimation: n, spriteOpacity: i, widthAnimation: l } = this;
        (i.setValue(1), n.setValue(0));
        let a = [];
        for (let e = 0; e < 23; e++) a.push(r.A.timing(n, { toValue: -26 * e, duration: 17 }));
        r.A.sequence([
            r.A.timing(t, { toValue: 0, duration: j.DURATION_OUT, easing: j.EASING_OUT }),
            r.A.sequence(a),
            r.A.timing(l, { toValue: 0, duration: 125 }),
        ]).start(e);
    }
    getScaleStyle() {
        let { scaleAnimation: e } = this;
        return r.A.accelerate({
            transform: [{ scale: e.interpolate({ inputRange: [0, 1], outputRange: [j.SCALE_MIN, j.SCALE_MAX] }) }],
            opacity: e,
        });
    }
    getSpriteStyle() {
        let { spriteAnimation: e, spriteOpacity: t } = this;
        return { backgroundPosition: e, opacity: t };
    }
    getWidthStyle() {
        return {
            width: this.widthAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: ["0px", `${this.props.width}px`],
            }),
        };
    }
    render() {
        let { theme: e, children: t, className: n } = this.props,
            l = (0, d.M)(e),
            a = s()(N._y, { [y.cp]: l, [y.QB]: !l });
        return (0, i.jsxs)(r.A.div, {
            role: "listitem",
            className: s()(N.kY, n),
            style: this.getWidthStyle(),
            children: [
                (0, i.jsx)("div", {
                    className: s()(N.XY, E.xM, E.wq, E.Hu),
                    children: (0, i.jsx)(r.A.div, { className: a, style: this.getSpriteStyle() }),
                }),
                (0, i.jsx)(r.A.div, { style: this.getScaleStyle(), children: t }),
            ],
        });
    }
}
n.d(
    t,
    {},
    {
        A: function (e) {
            var t;
            let { participants: n, onContextMenu: l, className: a, onClick: r, width: d, guildId: E } = e,
                y = (0, h.Ay)(),
                j = ((t = n.length), ((0, u.FT)(u._3.SIZE_80) + 16) * t > d ? u._3.SIZE_40 : u._3.SIZE_80),
                _ = (0, o.bG)([x.A], () => x.A.isFocused()),
                v = (0, m.oN)(),
                S = (0, o.bG)(
                    [g.Ay],
                    () => new Map(n.filter(f.Xw).map((e) => [e.user.id, g.Ay.isLocalMute(e.user.id)])),
                    [n],
                ),
                P = (0, o.bG)(
                    [A.A],
                    () => new Map(n.filter(f.Xw).map((e) => [e.user.id, A.A.isLocalSoundboardMuted(e.user.id)])),
                    [n],
                ),
                O = n.map((e) => {
                    if (e.type !== f.lp.USER) return null;
                    let { user: t, speaking: n, ringing: a, playingSoundboard: s } = e,
                        o = (0, m.Nd)(e.voiceState, v),
                        c = null;
                    !0 === S.get(t.id)
                        ? (c = I.intl.string(I.t.Q8Uzof))
                        : o?.isVoiceDeafened() === !0
                          ? (c = I.intl.string(I.t.NjmiOL))
                          : o?.isVoiceMuted() === !0
                            ? (c = I.intl.string(I.t.tjtv3P))
                            : !0 === P.get(t.id) && (c = I.intl.string(I.t["9bJYWN"]));
                    let d =
                        null != c
                            ? I.intl.formatToPlainString(I.t["1+MVBP"], { userName: t.username, status: c })
                            : t.username;
                    return (0, i.jsx)(
                        T,
                        {
                            className: N.Wp,
                            width: (0, u.FT)(j),
                            theme: y,
                            children: (0, i.jsx)(p.s, {
                                "aria-label": d,
                                onClick: (t) => r?.(e, t),
                                onContextMenu: (t) => l?.(e, t),
                                children: (0, i.jsx)(
                                    C.Ay,
                                    {
                                        userId: t.id,
                                        src: t.getAvatarURL(E, (0, u.FT)(j), n && _),
                                        size: j,
                                        muted: o?.isVoiceMuted() ?? !1,
                                        deafen: o?.isVoiceDeafened() ?? !1,
                                        voiceStatus: (0, u.n$)(n, s),
                                        ringing: a,
                                    },
                                    e.id,
                                ),
                            }),
                        },
                        t.id,
                    );
                });
            return (0, i.jsx)(c.F, { component: "div", role: "list", className: s()(N.zr, a), children: O });
        },
    },
);
