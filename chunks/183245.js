n.d(i, { default: () => er });
var s = n(477900);
n(582128);
var r = n(165862),
    d = n(477782),
    t = n(442433),
    l = n(847767),
    a = n(358367),
    o = n(155718),
    c = n(468389),
    u = n(793574),
    h = n(810845),
    x = n(854182),
    m = n(575079),
    A = n(855187),
    j = n(479335),
    g = n(152465),
    v = n(657391),
    p = n(50268),
    I = n(708645),
    U = n(414636),
    f = n(106401),
    C = n(803664),
    _ = n(29293),
    M = n(509302),
    b = n(497600),
    w = n(173500),
    E = n(239211),
    N = n(949674),
    T = n(855986),
    X = n(646514),
    k = n(192308),
    D = n(962378),
    G = n(778712),
    O = n(834730),
    R = n(97808),
    S = n(308528),
    Z = n(297413),
    P = n(966327),
    y = n(287809),
    z = n(146587),
    B = n(575721);
function L(e) {
    let { color: i, className: n } = e;
    return (0, s.jsx)("svg", {
        className: n,
        height: "16",
        width: "80",
        viewBox: "0 0 80 16",
        xmlns: "http://www.w3.org/2000/svg",
        children: (0, s.jsxs)("g", {
            fill: "none",
            fillRule: "evenodd",
            opacity: ".6",
            children: [
                (0, s.jsx)("path", { d: "m0 0h80v16h-80z" }),
                (0, s.jsxs)("g", {
                    stroke: i,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    children: [
                        (0, s.jsx)("path", { d: "m71 1h4v4.16" }),
                        (0, s.jsx)("path", { d: "m2 1h4v4.16", transform: "matrix(-1 0 0 1 8 0)" }),
                        (0, s.jsx)("path", { d: "m51 1h4m6 0h4m-24 0h4m-14 0h4m-14 0h4m-23 11v-2m9-9h4" }),
                        (0, s.jsx)("path", { d: "m72.13 10.474 2.869 3.12 2.631-3.12" }),
                    ],
                }),
            ],
        }),
    });
}
var W = n(984894),
    Y = n(399476),
    q = n(889460),
    F = n(448290),
    H = n(301541),
    J = n(460597),
    K = n(734057),
    Q = n(313998),
    V = n(198229),
    $ = n(243949),
    ee = n(972432),
    ei = n(77544),
    en = n(652215);
function es(e) {
    var i, n;
    let l,
        a,
        u,
        {
            user: I,
            channel: es,
            context: er,
            showChatItems: ed = !0,
            showMediaItems: et = !1,
            showChannelCallItems: el = !1,
            showModalItems: ea = !0,
            onSelect: eo,
            onHeightUpdate: ec,
            onInteraction: eu,
        } = e,
        eh = (0, $.A)({ userId: I.id, guildId: null }),
        ex = (0, U.gE)(I, void 0),
        em = (0, F.A)(I, (0, g.I)(er === en.BRT.POPOUT ? null : es.id)),
        eA = es.id,
        ej = (0, Q.A)(I, eA),
        eg = (0, H.A)(I.id, er),
        ev = (0, N.A)({ user: I, context: er }),
        ep = (0, b.A)({ user: I, channelId: es.id, context: er }),
        eI = (0, _.A)({ user: I }),
        eU = (0, ee.A)(I.id),
        ef =
            ((i = I.id),
            (n = es.id),
            (l = (0, T.bG)([y.default], () => y.default.getCurrentUser(), [])),
            null == (a = (0, T.bG)([K.A], () => K.A.getChannel(n), [n])) ||
            a.isOwner(i) ||
            null == l ||
            !a.isOwner(l.id) ||
            !a.recipients?.includes(i)
                ? null
                : (0, s.jsx)(d.Dr, {
                      id: "remove",
                      label: z.intl.string(z.t["n5zMI+"]),
                      action: () => S.default.removeRecipient(n, i),
                      color: "danger",
                  })),
        eC = (0, V.A)(I.id),
        e_ = (0, j.u)({ userId: I.id, channelId: es.id, guildId: es.getGuildId() }),
        eM = (0, W.A)(I.id, es.id),
        eb = (0, q.A)({ user: I }),
        ew = (0, c.A)(null, I),
        eE = (0, C.A)({ user: I }),
        eN = (0, M.A)({ user: I }),
        eT = (0, J.A)({ user: I }),
        eX = (0, E.A)({ user: I, location: "GroupDMUserContextMenu" }),
        ek = (0, Y.A)({ user: I, location: "GroupDMUserContextMenu" }),
        eD = (0, p.A)({ id: I.id, label: z.intl.string(z.t["/AXYnE"]) }),
        eG = (0, ei.A)(I.id),
        eO = (0, m.A)(I.id),
        eR = (0, x.A)(es.id),
        eS = (0, f.A)(I),
        eZ = (0, A.A)(I.id),
        eP = (0, h.A)(es.id, I.id),
        ey = (0, w.A)({
            commandType: o.kc.USER,
            commandTargetId: I.id,
            channel: es,
            guildId: void 0,
            onHeightUpdate: ec,
        }),
        ez =
            null == (u = (0, T.bG)([y.default], () => y.default.getCurrentUser())) ||
            es.ownerId !== u.id ||
            I.id === u.id
                ? null
                : (0, s.jsx)(d.Dr, {
                      id: "make-dm-owner",
                      color: "danger",
                      label: z.intl.string(z.t["6t3CyN"]),
                      action: () => {
                          (0, k.qf)((e) =>
                              (0, s.jsx)(D.u, {
                                  title: z.intl.string(z.t.WZoUsm),
                                  confirmText: z.intl.string(z.t["cY+Oob"]),
                                  cancelText: z.intl.string(z.t["ETE/oC"]),
                                  onConfirm: () => S.default.setDMOwner(es.id, I.id),
                                  ...e,
                                  children: (0, s.jsxs)("div", {
                                      className: B.Uh,
                                      children: [
                                          (0, s.jsx)(L, { color: X.A.unsafe_rawColors.PRIMARY_300.css }),
                                          (0, s.jsxs)("div", {
                                              className: B.nS,
                                              children: [
                                                  (0, s.jsx)("div", {
                                                      className: B.HT,
                                                      children: (0, s.jsx)(P.A, { user: u, size: G._3.SIZE_80 }),
                                                  }),
                                                  (0, s.jsx)("div", {
                                                      className: B.to,
                                                      children: (0, s.jsx)(P.A, { user: I, size: G._3.SIZE_80 }),
                                                  }),
                                              ],
                                          }),
                                          (0, s.jsx)(O.E, {
                                              variant: "body-md/normal",
                                              children: z.intl.format(z.t.gsBb3F, {
                                                  usernameHook: (e, i) =>
                                                      (0, s.jsx)(
                                                          Z.A,
                                                          {
                                                              usernameIcon: (0, s.jsx)(R.eu, {
                                                                  className: B.jj,
                                                                  src: I.getAvatarURL(void 0, 16),
                                                                  size: G._3.SIZE_16,
                                                                  "aria-hidden": !0,
                                                              }),
                                                              className: B.xK,
                                                              usernameClass: B.Xh,
                                                              discriminatorClass: B.D2,
                                                              user: I,
                                                          },
                                                          i,
                                                      ),
                                              }),
                                          }),
                                      ],
                                  }),
                              }),
                          );
                      },
                  }),
        eB = (0, v.A)({ botUser: I, entryPoint: "bot_context_menu", location: "GroupDMUserContextMenu" }),
        eL = I.isNonUserBot(),
        eW = es.isManaged(),
        eY = es.recipients?.includes(I.id);
    return (0, s.jsxs)(r.W, {
        "data-menu-migrated": !0,
        navId: "user-context",
        onClose: t.Z_,
        "aria-label": z.intl.string(z.t.liqwPJ),
        onSelect: eo,
        onInteraction: eu,
        children: [
            !eL &&
                (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(d.rX, { children: eS }),
                        (0, s.jsxs)(d.rX, {
                            children: [ea && eh, eB, ea && ex, ed && em, eg, ev, !eW && ej, ea && ep, ea && eI, eG],
                        }),
                        et && (0, s.jsx)(d.rX, { children: eU }),
                        eY && (0, s.jsxs)(d.rX, { children: [!eW && ef, ez] }),
                        (0, s.jsx)(d.rX, { children: ea && ew }),
                        el && (0, s.jsxs)(d.rX, { children: [eP, eR, eO] }),
                        (0, s.jsxs)(d.rX, {
                            children: [
                                et && eC,
                                et && e_,
                                et && eM,
                                et && eZ,
                                ey,
                                ea && eb,
                                eE,
                                eN,
                                eT,
                                ea && ek,
                                ea && eX,
                            ],
                        }),
                    ],
                }),
            (0, s.jsx)(d.rX, { children: eD }),
        ],
    });
}
let er = (0, a.A)(
    (0, l.A)(
        function (e) {
            return (0, s.jsx)(I.ZQ, {
                user: e.user,
                guildId: void 0,
                location: "GroupDMUserContextMenu",
                children: (0, s.jsx)(es, { ...e }),
            });
        },
        { object: en.ZSU.CONTEXT_MENU },
    ),
    [u.A.CONTEXT_MENU, u.A.GROUP_DM_USER_MENU],
);
