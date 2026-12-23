n.d(t, { A: () => O });
var i = n(991690),
    r = n(858899),
    a = n(73153),
    s = n(574172),
    l = n(869146),
    o = n(625180),
    d = n(439372),
    u = n(462972),
    c = n(308277),
    _ = n(95701),
    E = n(129230),
    f = n(91242),
    A = n(936235),
    h = n(457827),
    I = n(957959),
    p = n(652215);
class m extends d.A {
    static displayName = "FramesManager";
    actions = {
        RPC_APP_DISCONNECTED: (e) => {
            this.handleRPCDisconnect(e);
        },
        FRAME_LAUNCH: (e) => {
            let { applicationId: t, analyticsContext: n, surface: i } = e;
            (0, I.A)(i) || (0, u.Pd)(t, n);
        },
        FRAME_LAUNCH_FAIL: (e) => {
            let { applicationId: t, error: n, analyticsContext: i, surface: r } = e;
            (0, I.A)(r) || (0, u.ms)(t, n, i);
        },
        FRAME_STOP: (e) => {
            let { applicationId: t, surface: n } = e;
            (0, I.A)(n) || (0, u.iG)(t);
        },
        VOICE_CHANNEL_SELECT: (e) => {
            this.handleVoiceChannelSelect(e);
        },
        CHANNEL_DELETE: (e) => {
            let { channel: t } = e;
            for (let e of f.A.getFramesForChannel(t.id)) (0, h.r)(e.id);
        },
        GUILD_DELETE: (e) => {
            let { guild: t } = e;
            if (!("unavailable" in t) || !0 !== t.unavailable)
                for (let e of f.A.getAllFrames())
                    e.surface.type !== i.U.MAIN &&
                        e.surface.type !== i.U.OVERLAY &&
                        e.surface.guildId === t.id &&
                        (0, h.r)(e.id);
        },
        CHANNEL_UPDATES: (e) => {
            let { channels: t } = e;
            for (let e of t)
                if (!(0, _.Gw)(e.type))
                    for (let t of f.A.getFramesForChannel(e.id))
                        t.surface.type !== i.U.MAIN && t.applicationId !== e.application_id && (0, h.r)(t.id);
        },
    };
    handleVoiceChannelSelect = (e) => {
        let { channelId: t, currentVoiceChannelId: n } = e;
        if (null != n && n !== t)
            for (let e of f.A.getFramesForSurface({ type: i.U.VOICE_CHANNEL, channelId: n })) (0, h.r)(e.id);
    };
    handleRPCDisconnect = (e) => {
        let { reason: t } = e;
        if (null == t || !(0, c.A)(e)) return;
        let n = f.A.getFrameByEmbeddedContext(e.context, e.source.iframeId);
        null != n &&
            ((0, A.A)(n.id),
            (0, h.r)(n.id),
            t.code !== p.YI$.CLOSE_NORMAL &&
                (E.default.track(p.HAw.ACTIVITY_CLOSED_RPC_ERROR, {
                    rpc_close_code: t.code,
                    rpc_message: t.message,
                    application_id: n.applicationId,
                }),
                this.showRPCDisconnectErrorUI(t)));
    };
}
var g = n(165610),
    T = n(392164),
    S = n(146587);
let N = !1,
    C = !1,
    O = new (class extends m {
        static displayName = "FramesWebManager";
        _initialize() {
            (super._initialize(),
                l.A.addChangeListener(this.handlePopoutWindowUpdate),
                a.h.subscribe("POPOUT_WINDOW_OPEN", this.handlePopoutWindowOpen),
                a.h.subscribe("FRAME_LAUNCH", this.handleFrameLaunch),
                a.h.subscribe("LOGOUT", this.handleLogout),
                a.h.subscribe("FRAME_POP_IN", this.handlePopInFrame));
        }
        _terminate() {
            (super._terminate(),
                l.A.removeChangeListener(this.handlePopoutWindowUpdate),
                a.h.unsubscribe("POPOUT_WINDOW_OPEN", this.handlePopoutWindowOpen),
                a.h.unsubscribe("FRAME_LAUNCH", this.handleFrameLaunch),
                a.h.unsubscribe("LOGOUT", this.handleLogout),
                a.h.unsubscribe("FRAME_POP_IN", this.handlePopInFrame));
        }
        handlePopoutWindowOpen = (e) => {
            let { key: t } = e;
            t === p.MLl.ACTIVITY_POPOUT && (C = !1);
        };
        handlePopoutWindowUpdate = () => {
            let e = N,
                t = l.A.getWindowOpen(p.MLl.ACTIVITY_POPOUT);
            if ((!e || t || C || o.A.clearMainFrameSlot(), (N = t), !l.A.getWindowOpen(T.f)))
                for (let e of f.A.getFramesForSurface(g.ZN)) (0, g.zB)(e) === T.f && (0, h.r)(e.id);
        };
        handleLogout = () => {
            for (let e of f.A.getAllFrames()) e.surface.type === i.U.OVERLAY && (0, h.r)(e.id);
        };
        handleFrameLaunch = (e) => {
            let { frameId: t, hostWindowKey: n } = e;
            n !== T.f || l.A.getWindowOpen(T.f) || (0, h.r)(t);
        };
        handlePopInFrame = () => {
            ((C = !0), s.close(p.MLl.ACTIVITY_POPOUT));
            let e = f.A.getMainFrame();
            null != e && (e.intent === g.sV.MAIN ? o.A.resetFrameLayoutModes(e.id) : o.A.clearMainFrameSlot());
        };
        showRPCDisconnectErrorUI(e) {
            let { code: t, message: n } = e,
                i = `${S.intl.formatToPlainString(S.t.hbiAO6, { code: t })}: ${n}`;
            (0, r.P0)({ text: i, variant: "critical" });
        }
    })();
