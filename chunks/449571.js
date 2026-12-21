var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(289873),
    d = n(73153),
    c = n(367513),
    u = n(951001),
    _ = n(398590),
    E = n(793574),
    f = n(688810),
    A = n(429913),
    h = n(568598),
    I = n(628983),
    p = n(477754),
    m = n(976860),
    g = n(272812),
    T = n(461782),
    S = n(334463),
    N = n(309010),
    C = n(287809),
    O = n(991898),
    R = n(933958),
    y = n(851907),
    L = n(838274),
    b = n(536246),
    D = n(108959),
    v = n(358415),
    P = n(56129),
    M = n(824613),
    U = n(51250),
    w = n(5867),
    G = n(652215),
    x = n(806931),
    k = n(917550),
    F = n(411801),
    B = n(967481),
    V = n(969426);
function H(e) {
    let { channel: t, isLoading: n } = e,
        [a, E] = r.useState(!1),
        f = (0, l.bG)([R.Ay], () => R.Ay.getCurrentEmbeddedActivity()),
        L = f?.applicationId,
        H = (0, l.bG)([R.Ay], () => null != L && R.Ay.isProxyTicketRefreshing(L), [L]),
        j = (0, l.bG)([R.Ay], () => R.Ay.getActivityPanelMode()),
        W = (0, A.h)(L),
        Y = f?.launchId,
        K = (0, l.bG)([N.Ay], () => N.Ay.getChannelId() === t?.id),
        { dockedRect: $, isHidden: z } = (0, l.cf)([S.A], () => {
            let e = S.A.pipWindow;
            return { dockedRect: null != e ? S.A.getDockedRect(e.id) : null, isHidden: S.A.isEmbeddedActivityHidden() };
        }),
        X = (0, y.xi)({ channelId: t?.id }),
        {
            activityParticipant: q,
            selectedParticipant: Q,
            participantsOpen: J,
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
        Z = K || null != X,
        ee = (0, D.A)(t?.id),
        et = ee && Q?.type !== x.lp.ACTIVITY,
        en = !ee && j === w.Gd.PIP,
        ei = (!Z || (Z && (et || en) && null == $)) && !z,
        er = ei && null != S.A.pipVideoWindow && null != S.A.pipActivityWindow;
    function ea() {
        if (null != t) {
            null != f &&
                c.A.selectParticipant(
                    t.id,
                    (0, h.Qt)({ applicationId: f.applicationId, instanceId: f.compositeInstanceId }),
                );
            let e = t.getGuildId() ?? G.ME;
            (u.A.channelListScrollTo(e, t.id), (0, m.uh)(e, t.id));
        }
        null == X && (0, _.bz)();
    }
    function es() {
        E(!a);
    }
    if (
        (r.useEffect(() => {
            if (null != L) {
                let e = ei ? k.b.PIP : k.b.FOCUSED;
                d.h.dispatch({ type: "ACTIVITY_LAYOUT_MODE_UPDATE", layoutMode: e, applicationId: L });
            }
        }, [L, ei]),
        null == f || null == Y || ((0, D.A)(t?.id) && null == q) || null == W || !0 === f.renderInFramePool)
    )
        return null;
    let el = Array.from(f.userIds)
            .map((e) => C.default.getUser(e))
            .filter((e) => null != e),
        eo = (0, U.A)(f, t);
    return (0, i.jsx)(T.Ay, {
        timeout: 2e3,
        children: (e) => {
            let { idle: r, onActive: l, onForceIdle: d } = e;
            return (0, i.jsxs)(g.A, {
                className: s()(F.zr, {
                    [F.NW]: ei,
                    [V.a8]: ei,
                    [B.N7]: r && !f.config?.useInteractivePIP,
                    [F.p0]: ei && !a,
                    [F.ST]: ei && a,
                    [F.R]: z,
                    [F.Gq]: er,
                }),
                noBorder: !ei,
                children: [
                    (0, i.jsx)("div", {
                        className: "theme-dark",
                        children: (function (e) {
                            let { onActive: n, onForceIdle: r, idle: s, isActivityInTextChannel: l, users: o } = e;
                            return ei && null != f && (q?.type === x.lp.ACTIVITY || l)
                                ? f.config?.useInteractivePIP
                                    ? (0, i.jsx)(P.tM, {
                                          onJumpToChannel: ea,
                                          applicationId: f.applicationId,
                                          channel: t,
                                          showControls: !s,
                                          onMouseDown: n,
                                          onMouseMove: n,
                                          onMouseLeave: r,
                                          onToggleHeight: es,
                                          isExpanded: a,
                                          hideExpandedButton: l,
                                          embeddedActivity: f,
                                      })
                                    : l
                                      ? (0, i.jsx)(P.Mp, {
                                            idle: s,
                                            onMouseMove: n,
                                            onMouseDown: n,
                                            onMouseLeave: r,
                                            onJumpToChannel: () => {
                                                (ea(), (0, O.gk)(w.Gd.PANEL));
                                            },
                                            channel: t,
                                            applicationId: f.applicationId,
                                            users: o,
                                            embeddedActivity: f,
                                        })
                                      : null == q
                                        ? null
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", {
                                                      onMouseMove: n,
                                                      onMouseDown: n,
                                                      onMouseLeave: r,
                                                      className: F.IU,
                                                      onDoubleClick: ea,
                                                  }),
                                                  (0, i.jsx)(P.gE, {
                                                      idle: s,
                                                      onMouseMove: n,
                                                      onMouseDown: n,
                                                      onMouseLeave: r,
                                                      onJumpToChannel: ea,
                                                      channel: t,
                                                      applicationId: f.applicationId,
                                                      selectedParticipant: q,
                                                      embeddedActivity: f,
                                                  }),
                                              ],
                                          })
                                : null;
                        })({ onActive: l, onForceIdle: d, idle: r, isActivityInTextChannel: en, users: el }),
                    }),
                    n || H
                        ? (0, i.jsx)(o.y, { className: s()(F.pU, { [F.p0]: ei && !a, [F.ST]: ei && a }) })
                        : (0, i.jsx)(v.oI, {
                              allowPopups: (0, b.b)(W),
                              referrerPolicy: "origin",
                              url: f.url,
                              contextSource: { type: p.f.ACTIVITY, applicationId: f.applicationId },
                              queryParams: eo,
                              className: s()(F.pU, {
                                  [F.p0]: ei && !a,
                                  [F.ST]: ei && a,
                                  [F.v8]: ei && !f.config?.useInteractivePIP,
                              }),
                              shouldRefocus: !ei && K,
                              onIframeMount: (e) => (0, M.hN)(f.applicationId, e),
                              onIframeUnmount: (e) => (0, M.WO)(f.applicationId, e),
                          }),
                    !ei &&
                        null != t &&
                        (0, i.jsx)(P.ll, { participantsOpen: J, showToggleParticipants: !1, channelId: t.id }),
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
                r = R.Ay.getCurrentEmbeddedActivity();
            (0, L.A)({ connectedEmbeddedActivity: r });
            let { analyticsLocations: a } = (0, f.Ay)(E.A.ACTIVITY_PIP);
            return (0, i.jsx)(f.f5, { value: a, children: (0, i.jsx)(H, { channel: t, isLoading: null == r, ...n }) });
        },
    },
);
