e.d(i, { default: () => $ });
var t = e(477900);
e(582128);
var l = e(855986),
    r = e(165862),
    s = e(477782),
    a = e(442433),
    d = e(847767),
    c = e(358367),
    A = e(468389),
    o = e(793574),
    h = e(50268),
    u = e(93055),
    x = e(438653),
    j = e(6351),
    X = e(250737),
    g = e(992766),
    C = e(508654),
    b = e(24661),
    _ = e(446600),
    p = e(687340),
    N = e(533957),
    f = e(886393),
    m = e(477190),
    v = e(307623),
    E = e(317910),
    L = e(686449),
    V = e(945886),
    k = e(146587);
function G(n) {
    let i = (0, l.bG)([V.A], () => V.A.isCollapsed(n.id), [n.id]);
    return __OVERLAY__
        ? null
        : (0, t.jsx)(s.sL, {
              id: "hide-voice-names",
              label: k.intl.string(k.t.LxzNiu),
              action: () => L.A.update(n.id),
              checked: i,
          });
}
var I = e(475777),
    S = e(511904),
    T = e(906964),
    O = e(995102),
    Z = e(288104),
    M = e(969128),
    H = e(836887),
    Q = e(304694),
    U = e(314116),
    w = e(849736),
    B = e(233993),
    D = e(576705);
function R(n, i) {
    let e = (0, l.bG)([D.A], () => D.A.can(B.QY, n), [n]);
    return null != i && e
        ? (0, t.jsx)(s.Dr, {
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
    y = e(671483),
    z = e(217563),
    F = e(367513),
    Y = e(976860),
    q = e(652215);
function J(n, i) {
    return (0, l.bG)([D.A], () => D.A.can(q.xBc.CONNECT, n), [n]) && n.isGuildVocal()
        ? (0, t.jsx)(s.Dr, {
              id: "open-chat",
              label: k.intl.string(k.t.ZXxLQg),
              action: () => {
                  (F.A.updateChatOpen(n.id, !0), (0, Y.uh)(i.id, n.id));
              },
          })
        : null;
}
function K(n) {
    let { channel: i, guild: e, onSelect: d } = n,
        c = i.isGuildStageVoice(),
        o = (0, l.bG)([_.A], () => (c ? _.A.getStageInstanceByChannel(i.id) : void 0), [c, i.id]),
        u = (0, S.A)(i),
        g = (0, f.A)(i),
        p = (0, C.Qs)(i.id),
        N = (0, b.A)(p?.id, e, i),
        m = R(i, o),
        v = (0, x.C)(i),
        E = (0, X.A)(i),
        L = (0, j.A)(i),
        V = (0, T.A)(i),
        I = G(i),
        M = (0, O.A)(i),
        U = (0, Z.A)(i),
        w = J(i, e),
        B = (0, y.A)(i, e),
        D = (0, h.A)({ id: i.id, label: k.intl.string(k.t.gFHI3k) }),
        W = (0, Q.A)(i),
        z = (0, H.A)(i, "ChannelListVoiceChannelContextMenu"),
        F = (0, A.A)(i);
    return (0, t.jsxs)(r.W, {
        "data-menu-migrated": !0,
        navId: "channel-context",
        onClose: a.Z_,
        "aria-label": k.intl.string(k.t.Xm41aV),
        onSelect: d,
        children: [
            (0, t.jsx)(s.rX, { children: null != p ? N : m }),
            (0, t.jsx)(s.rX, { children: u }),
            (0, t.jsxs)(s.rX, { children: [L, V, E] }),
            (0, t.jsxs)(s.rX, { children: [F, g] }),
            (0, t.jsxs)(s.rX, { children: [w, B, I, W] }),
            (0, t.jsxs)(s.rX, { children: [M, U] }),
            (0, t.jsx)(s.rX, { children: z }),
            (0, t.jsx)(s.rX, { children: v }),
            (0, t.jsxs)(s.rX, { children: [D, null] }),
        ],
    });
}
function P(n) {
    let { channel: i, guild: e, onSelect: d } = n,
        c = i.isGuildStageVoice(),
        o = (0, l.bG)([_.A], () => (c ? _.A.getStageInstanceByChannel(i.id) : void 0), [c, i.id]),
        u = (0, S.A)(i),
        j = (0, f.A)(i),
        X = (0, C.Qs)(i.id),
        L = (0, b.A)(X?.id, e, i),
        V = R(i, o),
        U = (0, x.z)(i),
        w = (0, x.C)(i),
        B = G(i),
        D = (0, E.A)(i),
        F = (0, I.A)(i, e, o),
        Y = J(i, e),
        q = (0, y.A)(i, e),
        K = (0, z.A)(i, e.id),
        P = (0, N.A)(i, e),
        $ = (0, m.A)(i, e),
        nn = (0, v.A)(i),
        ni = (0, h.A)({ id: i.id, label: k.intl.string(k.t.gFHI3k) }),
        ne = (0, Q.A)(i),
        nt = (0, H.A)(i, "ChannelListVoiceChannelContextMenu"),
        nl = (0, A.A)(i),
        nr = (0, W.A)(i),
        ns = (0, M.A)(i),
        na = (0, p.A)(i),
        nd = (0, g.A)(i),
        nc = (0, O.A)(i),
        nA = (0, Z.A)(i),
        no = (0, T.A)(i);
    return (0, t.jsxs)(r.W, {
        "data-menu-migrated": !0,
        navId: "channel-context",
        onClose: a.Z_,
        "aria-label": k.intl.string(k.t.Xm41aV),
        onSelect: d,
        children: [
            (0, t.jsx)(s.rX, { children: null != X ? L : V }),
            (0, t.jsx)(s.rX, { children: u }, "mark-as-read-or-favorite"),
            (0, t.jsx)(s.rX, { children: U }),
            (0, t.jsxs)(s.rX, { children: [F, nl, nr, ns, na, j] }, "channel-actions"),
            (0, t.jsxs)(s.rX, { children: [K, Y, q, B, nd, ne] }, "voice-actions"),
            (0, t.jsxs)(s.rX, { children: [nc, nA] }, "notifications"),
            (0, t.jsx)(s.rX, { children: nt }),
            (0, t.jsx)(s.rX, { children: no }),
            (0, t.jsxs)(s.rX, { children: [D, P, $, nn] }, "admin-actions"),
            (0, t.jsx)(s.rX, { children: w }),
            (0, t.jsxs)(s.rX, { children: [ni, null] }, "developer-actions"),
        ],
    });
}
let $ = (0, c.A)(
    (0, d.A)(
        function (n) {
            return (0, u.DZ)() ? (0, t.jsx)(K, { ...n }) : (0, t.jsx)(P, { ...n });
        },
        { object: q.ZSU.CONTEXT_MENU },
    ),
    [o.A.CONTEXT_MENU, o.A.CHANNEL_LIST_VOICE_CHANNEL_MENU],
);
