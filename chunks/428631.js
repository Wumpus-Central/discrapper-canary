e.d(i, { default: () => nn });
var t = e(477900);
e(582128);
var l = e(855986),
    a = e(165862),
    r = e(477782),
    s = e(442433),
    c = e(847767),
    d = e(358367),
    o = e(468389),
    A = e(793574),
    h = e(657391),
    u = e(50268),
    x = e(93055),
    j = e(438653),
    C = e(6351),
    X = e(250737),
    g = e(992766),
    p = e(508654),
    b = e(24661),
    _ = e(446600),
    v = e(687340),
    N = e(533957),
    f = e(886393),
    m = e(477190),
    E = e(307623),
    L = e(317910),
    V = e(686449),
    I = e(945886),
    k = e(146587);
function G(n) {
    let i = (0, l.bG)([I.A], () => I.A.isCollapsed(n.id), [n.id]);
    return __OVERLAY__
        ? null
        : (0, t.jsx)(r.sL, {
              id: "hide-voice-names",
              label: k.intl.string(k.t.LxzNiu),
              action: () => V.A.update(n.id),
              checked: i,
          });
}
var S = e(475777),
    T = e(511904),
    M = e(906964),
    O = e(995102),
    Z = e(288104),
    y = e(969128),
    H = e(836887),
    Q = e(82313),
    U = e(314116),
    w = e(849736),
    B = e(233993),
    D = e(576705);
function R(n, i) {
    let e = (0, l.bG)([D.A], () => D.A.can(B.QY, n), [n]);
    return null != i && e
        ? (0, t.jsx)(r.Dr, {
              id: "end-stage",
              label: k.intl.string(k.t.saZaRb),
              color: "danger",
              action: function () {
                  (0, U.A)({
                      title: k.intl.string(k.t.gW9je1),
                      subtitle: k.intl.string(k.t.mT7jwN),
                      confirmText: k.intl.string(k.t.saZaRb),
                      onConfirm: () => (0, w.OE)(n),
                  });
              },
          })
        : null;
}
e(237984);
var W = e(704543),
    z = e(671483),
    F = e(217563),
    P = e(367513),
    Y = e(976860),
    q = e(652215);
function J(n, i) {
    return (0, l.bG)([D.A], () => D.A.can(q.xBc.CONNECT, n), [n]) && n.isGuildVocal()
        ? (0, t.jsx)(r.Dr, {
              id: "open-chat",
              label: k.intl.string(k.t.ZXxLQg),
              action: () => {
                  (P.A.updateChatOpen(n.id, !0), (0, Y.uh)(i.id, n.id));
              },
          })
        : null;
}
function K(n) {
    let { channel: i, guild: e, onSelect: c } = n,
        d = i.isGuildStageVoice(),
        A = (0, l.bG)([_.A], () => (d ? _.A.getStageInstanceByChannel(i.id) : void 0), [d, i.id]),
        x = (0, T.A)(i),
        g = (0, f.A)(i),
        v = (0, p.Qs)(i.id),
        N = (0, b.A)(v?.id, e, i),
        m = R(i, A),
        E = (0, j.C)(i),
        L = (0, X.A)(i),
        V = (0, C.A)(i),
        I = (0, M.A)(i),
        S = G(i),
        y = (0, O.A)(i),
        U = (0, Z.A)(i),
        w = J(i, e),
        B = (0, z.A)(i, e),
        D = (0, u.A)({ id: i.id, label: k.intl.string(k.t.gFHI3k) }),
        W = (0, Q.A)(i),
        F = (0, H.A)(i, "ChannelListVoiceChannelContextMenu"),
        P = (0, o.A)(i),
        Y = (0, h.A)({
            applicationId: i.application_id,
            entryPoint: "voice_channel",
            location: "ChannelListVoiceChannelContextMenu",
        });
    return (0, t.jsxs)(a.W, {
        "data-menu-migrated": !0,
        navId: "channel-context",
        onClose: s.Z_,
        "aria-label": k.intl.string(k.t.Xm41aV),
        onSelect: c,
        children: [
            (0, t.jsx)(r.rX, { children: null != v ? N : m }),
            (0, t.jsx)(r.rX, { children: x }),
            (0, t.jsxs)(r.rX, { children: [V, I, L] }),
            (0, t.jsxs)(r.rX, { children: [Y, P, g] }),
            (0, t.jsxs)(r.rX, { children: [w, B, S, W] }),
            (0, t.jsxs)(r.rX, { children: [y, U] }),
            (0, t.jsx)(r.rX, { children: F }),
            (0, t.jsx)(r.rX, { children: E }),
            (0, t.jsxs)(r.rX, { children: [D, null] }),
        ],
    });
}
function $(n) {
    let { channel: i, guild: e, onSelect: c } = n,
        d = i.isGuildStageVoice(),
        A = (0, l.bG)([_.A], () => (d ? _.A.getStageInstanceByChannel(i.id) : void 0), [d, i.id]),
        x = (0, T.A)(i),
        C = (0, f.A)(i),
        X = (0, p.Qs)(i.id),
        V = (0, b.A)(X?.id, e, i),
        I = R(i, A),
        U = (0, j.z)(i),
        w = (0, j.C)(i),
        B = G(i),
        D = (0, L.A)(i),
        P = (0, S.A)(i, e, A),
        Y = J(i, e),
        q = (0, z.A)(i, e),
        K = (0, F.A)(i, e.id),
        $ = (0, N.A)(i, e),
        nn = (0, m.A)(i, e),
        ni = (0, E.A)(i),
        ne = (0, u.A)({ id: i.id, label: k.intl.string(k.t.gFHI3k) }),
        nt = (0, Q.A)(i),
        nl = (0, H.A)(i, "ChannelListVoiceChannelContextMenu"),
        na = (0, o.A)(i),
        nr = (0, h.A)({
            applicationId: i.application_id,
            entryPoint: "voice_channel",
            location: "ChannelListVoiceChannelContextMenu",
        }),
        ns = (0, W.A)(i),
        nc = (0, y.A)(i),
        nd = (0, v.A)(i),
        no = (0, g.A)(i),
        nA = (0, O.A)(i),
        nh = (0, Z.A)(i),
        nu = (0, M.A)(i);
    return (0, t.jsxs)(a.W, {
        "data-menu-migrated": !0,
        navId: "channel-context",
        onClose: s.Z_,
        "aria-label": k.intl.string(k.t.Xm41aV),
        onSelect: c,
        children: [
            (0, t.jsx)(r.rX, { children: null != X ? V : I }),
            (0, t.jsx)(r.rX, { children: x }, "mark-as-read-or-favorite"),
            (0, t.jsx)(r.rX, { children: U }),
            (0, t.jsxs)(r.rX, { children: [P, nr, na, ns, nc, nd, C] }, "channel-actions"),
            (0, t.jsxs)(r.rX, { children: [K, Y, q, B, no, nt] }, "voice-actions"),
            (0, t.jsxs)(r.rX, { children: [nA, nh] }, "notifications"),
            (0, t.jsx)(r.rX, { children: nl }),
            (0, t.jsx)(r.rX, { children: nu }),
            (0, t.jsxs)(r.rX, { children: [D, $, nn, ni] }, "admin-actions"),
            (0, t.jsx)(r.rX, { children: w }),
            (0, t.jsxs)(r.rX, { children: [ne, null] }, "developer-actions"),
        ],
    });
}
let nn = (0, d.A)(
    (0, c.A)(
        function (n) {
            return (0, x.DZ)() ? (0, t.jsx)(K, { ...n }) : (0, t.jsx)($, { ...n });
        },
        { object: q.ZSU.CONTEXT_MENU },
    ),
    [A.A.CONTEXT_MENU, A.A.CHANNEL_LIST_VOICE_CHANNEL_MENU],
);
