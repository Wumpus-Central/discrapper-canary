var i = n(477900),
    r = n(582128),
    a = n(156828),
    s = n(991690),
    l = n(855986),
    o = n(31728),
    d = n(933958),
    c = n(216418),
    u = n(969151),
    _ = n(108959),
    E = n(449571),
    A = n(628983),
    f = n(71855),
    h = n(91242),
    I = n(326843),
    p = n(210954),
    m = n(915075),
    g = n(457864),
    T = n(699426),
    S = n(853757),
    N = n(869146),
    C = n(964404),
    O = n(806911),
    R = n(734057),
    y = n(334463),
    L = n(309010),
    b = n(531685),
    D = n(403362),
    v = n(652215),
    P = n(5867),
    M = n(806931),
    U = n(165610),
    w = n(155819);
let G = (0, a.Fe)({
        createPromise: () =>
            Promise.all([
                n.e(439080),
                n.e(784103),
                n.e(509793),
                n.e(698547),
                n.e(638114),
                n.e(983884),
                n.e(964602),
                n.e(864905),
                n.e(878741),
                n.e(891559),
                n.e(816197),
            ]).then(n.bind(n, 677793)),
        webpackId: 677793,
        name: "ConjureAppPictureInPictures",
    }),
    x = { [v.o1q.VIDEO]: O.A, [v.o1q.ACTIVITY]: E.A, [v.o1q.FRAME]: p.A },
    k = { minWidth: M.mn[M.R8.VIDEO], maxWidth: M.cF[M.R8.VIDEO] },
    F = [];
class B extends r.PureComponent {
    state = { selectedPIPWindowHeight: 0 };
    render() {
        let {
                selectedPIPWindow: e,
                pipWindows: t,
                pipWidth: n,
                maxX: r,
                maxY: a,
                dockedRect: s,
                appContext: l,
                roundCorners: o,
                getDockedRectPositionY: d,
                windowSize: c,
                inPopoutWindow: u,
                activityPIPWindow: _,
                chatOpen: E,
                callChatSidebarWidth: A,
                showConjureAppPictureInPictures: f,
            } = this.props,
            { selectedPIPWindowHeight: h } = this.state,
            I = document.body.style.getPropertyValue("--custom-guild-sidebar-width"),
            p = "" !== I ? parseInt(I, 10) : 240,
            S = c.width - p - (E ? A : 0);
        return (0, i.jsxs)(T.ic, {
            children: [
                (0, i.jsx)(g.Ay, {
                    pictureInPictureComponents: x,
                    selectedPIPWindow: e,
                    pipWindows: t,
                    pipWidth: n,
                    maxX: r,
                    maxY: a,
                    dockedRect: s,
                    onWindowMove: this.handleWindowMove,
                    onWindowResize: this.handleWindowResize,
                    onWindowHeightChange: this.handleWindowHeightChange,
                    appContext: l,
                    roundCorners: o,
                    resizeConfig: k,
                    getDockedRectPositionY: d,
                }),
                f
                    ? (0, i.jsx)(G, {
                          maxX: r,
                          maxY: a,
                          appContext: l,
                          floatingPictureInPicture:
                              null != e && !0 !== e.hidden && null == s ? { position: e.position, height: h } : null,
                      })
                    : null,
                u ? null : (0, i.jsx)(m.A, {}),
                (0, i.jsx)(T.Md, { className: !u && null != _ && E && S < 550 ? w.ah : void 0 }),
            ],
        });
    }
    handleWindowMove = (e, t) => {
        o.tw(e, t);
    };
    handleWindowResize = (e) => {
        o.EB(e, M.R8.VIDEO);
    };
    handleWindowHeightChange = (e) => {
        this.setState({ selectedPIPWindowHeight: e });
    };
}
let V = l.Ay.connectStores([N.A, d.Ay, b.A, R.A, L.Ay, y.A, A.A, C.Ay, h.A], (e) => {
    let t,
        { popoutWindowKey: n, popoutWindowHasTitleBar: i = !1, showConjureAppPictureInPictures: r = !1 } = e,
        a = N.A.getWindowOpen(v.MLl.CHANNEL_CALL_POPOUT),
        l = N.A.getWindowOpen(v.MLl.ACTIVITY_POPOUT),
        o = d.Ay.getCurrentEmbeddedActivity(),
        E = (0, u.H)(o?.location),
        p = null != o && !(0, _.A)(E, R.A, L.Ay),
        m = d.Ay.getActivityPanelMode(),
        g = p && m === P.Gd.PANEL,
        T = null != o && null != E && A.A.getSelectedParticipant(E)?.type === M.lp.ACTIVITY,
        O = (0, U.ny)(h.A.getMainFrame()),
        w = O?.data.layoutMode === U.y0.FOCUSED,
        G = null != n,
        x = G ? N.A.getWindow(n) : null,
        k = !!G && N.A.isWindowFullScreen(n),
        B = b.A.windowSize();
    G && (B = null == x ? B : { width: x.innerWidth, height: x.innerHeight });
    let V = G ? v.BRT.POPOUT : v.BRT.APP;
    t =
        (null != o && l) || (G && p) || (G && null != O)
            ? null
            : G || !a || p || null != O
              ? null != o && g
                  ? (y.A.pipActivityWindow ?? y.A.pipVideoWindow)
                  : null != O && w
                    ? (y.A.pipFrameWindow ?? y.A.pipVideoWindow ?? y.A.pipActivityWindow)
                    : (y.A.pipVideoWindow ?? y.A.pipActivityWindow ?? y.A.pipFrameWindow)
              : null;
    let H = Array.from(y.A.pipWindows.values()),
        j = y.A.pipWidth(M.R8.VIDEO),
        W = H.find((e) => e.component === v.o1q.VIDEO),
        Y = H.find((e) => e.component === v.o1q.ACTIVITY),
        K = [W, Y, H.find((e) => e.component === v.o1q.FRAME)].filter(D.Vq),
        $ = C.Ay.callChatSidebarWidth,
        z = L.Ay.getVoiceChannelId(),
        X = L.Ay.getChannelId() === z,
        q = null != z && A.A.getChatOpen(z),
        Q = g || T,
        J = Q && null != o && (0, c.q)(o.applicationId),
        Z = !Q && null != t && X;
    return {
        selectedPIPWindow: t,
        pipWindows: 0 === K.length ? F : K,
        pipWidth: j,
        maxX: B.width - (Z && q ? $ : 0),
        maxY: B.height,
        dockedRect: y.A.getDockedRect(t?.id ?? ""),
        getDockedRectPositionY: function (e) {
            return G && (0, S.q)({ withTitleBar: i, isFullScreen: k }) ? e - (0, f.LI)({ isPopoutWindow: G }) : e;
        },
        appContext: V,
        roundCorners: !J,
        windowSize: B,
        inPopoutWindow: G,
        activityPIPWindow: Y,
        chatOpen: q,
        callChatSidebarWidth: $,
        showConjureAppPictureInPictures:
            r && h.A.getAllFrames().some((e) => e.surface.type === s.U.APP_CHANNEL && (0, I.A)(e, C.Ay)),
    };
})(B);
n.d(t, {}, { A: V });
