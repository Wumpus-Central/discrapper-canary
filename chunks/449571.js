var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(289873),
    d = n(73153),
    u = n(367513),
    c = n(951001),
    _ = n(398590),
    E = n(793574),
    f = n(688810),
    A = n(429913),
    h = n(568598),
    I = n(628983),
    p = n(477754),
    m = n(303227),
    g = n(558076),
    T = n(360729),
    S = n(976860),
    N = n(272812),
    C = n(461782),
    O = n(334463),
    R = n(309010),
    y = n(287809),
    L = n(991898),
    b = n(933958),
    D = n(851907),
    v = n(838274),
    P = n(536246),
    M = n(108959),
    U = n(358415),
    w = n(56129),
    G = n(824613),
    x = n(51250),
    k = n(5867),
    F = n(652215),
    B = n(806931),
    V = n(917550),
    H = n(411801),
    j = n(967481),
    W = n(969426);
function Y(e) {
    let { channel: t, isLoading: n } = e,
        [a, E] = r.useState(!1),
        f = (0, l.bG)([b.Ay], () => b.Ay.getCurrentEmbeddedActivity()),
        v = f?.applicationId,
        Y = (0, l.bG)([b.Ay], () => null != v && b.Ay.isProxyTicketRefreshing(v), [v]),
        K = (0, l.bG)([b.Ay], () => b.Ay.getActivityPanelMode()),
        $ = (0, A.h)(v),
        z = f?.launchId,
        X = (0, l.bG)([R.Ay], () => R.Ay.getChannelId() === t?.id),
        { dockedRect: q, isHidden: Q } = (0, l.cf)([O.A], () => {
            let e = O.A.pipWindow;
            return { dockedRect: null != e ? O.A.getDockedRect(e.id) : null, isHidden: O.A.isEmbeddedActivityHidden() };
        }),
        J = (0, D.xi)({ channelId: t?.id }),
        {
            activityParticipant: Z,
            selectedParticipant: ee,
            participantsOpen: et,
        } = (0, l.cf)([I.A], () => ({
            activityParticipant:
                null != f && null != t
                    ? I.A.getParticipant(
                          t.id,
                          (0, h.Qt)({ applicationId: f.applicationId, instanceId: f.compositeInstanceId }),
                      )
                    : null,
            selectedParticipant: null != t ? I.A.getSelectedParticipant(t.id) : null,
            participantsOpen: null != t && I.A.getParticipantsOpen(t.id),
        })),
        en = X || null != J,
        ei = (0, M.A)(t?.id),
        er = t?.id,
        ea = t?.getGuildId(),
        { enabled: es } = (0, T.mf)({ guildId: ea ?? void 0, location: "PictureInPictureEmbeddedActivity" }),
        el = (0, l.bG)([g.A], () => null != er && g.A.isVisible(er), [er]),
        eo = ei && es && el,
        ed = ei && ee?.type !== B.lp.ACTIVITY,
        eu = !ei && K === k.Gd.PIP,
        ec = (!en || (en && (ed || eu || eo) && null == q)) && !Q,
        e_ = ec && null != O.A.pipVideoWindow && null != O.A.pipActivityWindow;
    function eE() {
        if (null != t) {
            (null != f &&
                u.A.selectParticipant(
                    t.id,
                    (0, h.Qt)({ applicationId: f.applicationId, instanceId: f.compositeInstanceId }),
                ),
                eo && (0, m.UV)(!0, t.id));
            let e = t.getGuildId() ?? F.ME;
            (c.A.channelListScrollTo(e, t.id), (0, S.uh)(e, t.id));
        }
        null == J && (0, _.bz)();
    }
    function ef() {
        E(!a);
    }
    if (
        (r.useEffect(() => {
            if (null != v) {
                let e = ec ? V.b.PIP : V.b.FOCUSED;
                d.h.dispatch({ type: "ACTIVITY_LAYOUT_MODE_UPDATE", layoutMode: e, applicationId: v });
            }
        }, [v, ec]),
        null == f || null == z || ((0, M.A)(t?.id) && null == Z) || null == $ || !0 === f.renderInFramePool)
    )
        return null;
    let eA = Array.from(f.userIds)
            .map((e) => y.default.getUser(e))
            .filter((e) => null != e),
        eh = (0, x.A)(f, t);
    return (0, i.jsx)(C.Ay, {
        timeout: 2e3,
        children: (e) => {
            let { idle: r, onActive: l, onForceIdle: d } = e;
            return (0, i.jsxs)(N.A, {
                className: s()(H.zr, {
                    [H.NW]: ec,
                    [W.a8]: ec,
                    [j.N7]: r && !f.config?.useInteractivePIP,
                    [H.p0]: ec && !a,
                    [H.ST]: ec && a,
                    [H.R]: Q,
                    [H.Gq]: e_,
                }),
                noBorder: !ec,
                children: [
                    (0, i.jsx)("div", {
                        className: "theme-dark",
                        children: (function (e) {
                            let { onActive: n, onForceIdle: r, idle: s, isActivityInTextChannel: l, users: o } = e;
                            return ec && null != f && (Z?.type === B.lp.ACTIVITY || l)
                                ? f.config?.useInteractivePIP
                                    ? (0, i.jsx)(w.tM, {
                                          onJumpToChannel: eE,
                                          applicationId: f.applicationId,
                                          channel: t,
                                          showControls: !s,
                                          onMouseDown: n,
                                          onMouseMove: n,
                                          onMouseLeave: r,
                                          onToggleHeight: ef,
                                          isExpanded: a,
                                          hideExpandedButton: l,
                                          embeddedActivity: f,
                                      })
                                    : l
                                      ? (0, i.jsx)(w.Mp, {
                                            idle: s,
                                            onMouseMove: n,
                                            onMouseDown: n,
                                            onMouseLeave: r,
                                            onJumpToChannel: () => {
                                                (eE(), (0, L.gk)(k.Gd.PANEL));
                                            },
                                            channel: t,
                                            applicationId: f.applicationId,
                                            users: o,
                                            embeddedActivity: f,
                                        })
                                      : null == Z
                                        ? null
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", {
                                                      onMouseMove: n,
                                                      onMouseDown: n,
                                                      onMouseLeave: r,
                                                      className: H.IU,
                                                      onDoubleClick: eE,
                                                  }),
                                                  (0, i.jsx)(w.gE, {
                                                      idle: s,
                                                      onMouseMove: n,
                                                      onMouseDown: n,
                                                      onMouseLeave: r,
                                                      onJumpToChannel: eE,
                                                      channel: t,
                                                      applicationId: f.applicationId,
                                                      selectedParticipant: Z,
                                                      embeddedActivity: f,
                                                  }),
                                              ],
                                          })
                                : null;
                        })({ onActive: l, onForceIdle: d, idle: r, isActivityInTextChannel: eu, users: eA }),
                    }),
                    n || Y
                        ? (0, i.jsx)(o.y, { className: s()(H.pU, { [H.p0]: ec && !a, [H.ST]: ec && a }) })
                        : (0, i.jsx)(U.oI, {
                              allowPopups: (0, P.b)($),
                              referrerPolicy: "origin",
                              url: f.url,
                              contextSource: { type: p.f.ACTIVITY, applicationId: f.applicationId },
                              queryParams: eh,
                              className: s()(H.pU, {
                                  [H.p0]: ec && !a,
                                  [H.ST]: ec && a,
                                  [H.v8]: ec && !f.config?.useInteractivePIP,
                              }),
                              shouldRefocus: !ec && X,
                              onIframeMount: (e) => (0, G.hN)(f.applicationId, e),
                              onIframeUnmount: (e) => (0, G.WO)(f.applicationId, e),
                          }),
                    !ec &&
                        null != t &&
                        (0, i.jsx)(w.ll, { participantsOpen: et, showToggleParticipants: !1, channelId: t.id }),
                ],
            });
        },
    });
}
n.d(
    t,
    {},
    {
        A: (e) => {
            let { channel: t, ...n } = e,
                r = b.Ay.getCurrentEmbeddedActivity();
            (0, v.A)({ connectedEmbeddedActivity: r });
            let { analyticsLocations: a } = (0, f.Ay)(E.A.ACTIVITY_PIP);
            return (0, i.jsx)(f.f5, { value: a, children: (0, i.jsx)(Y, { channel: t, isLoading: null == r, ...n }) });
        },
    },
);
