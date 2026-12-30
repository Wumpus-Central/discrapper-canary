n.r(t);
var r = n(477900),
    o = n(855986);
if (221552 == n.j) var a = n(43990);
if (221552 == n.j) var i = n(165862);
if (221552 == n.j) var l = n(477782);
if (221552 == n.j) var s = n(625903);
var _ = n(442433),
    c = n(47167),
    d = n(976860),
    p = n(152007),
    u = n(734057),
    m = n(994500),
    g = n(287809),
    h = n(661191),
    x = n(422770),
    C = n(857529),
    f = n(396055),
    b = n(385703),
    v = n(485389),
    A = n(989518),
    I = n(400298);
n(886707);
var y = n(652215);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channel: t } = e,
                n = (0, o.bG)([b.A, p.A, u.A], () => (0, x.T)(t.id), [t.id]),
                k = y.BVt.CHANNEL("@cap", t.id);
            return (0, v.L)() && (0, C.r)(t)
                ? (0, r.jsx)(a.$, {
                      text: n ? "View in Cap" : "Add to Cap",
                      icon: A.A,
                      size: "sm",
                      variant: "secondary",
                      onClick: () => {
                          if ((0, v.L)()) {
                              if (n) return void (0, d.pX)(k);
                              (0, f.IJ)({
                                  id: t.id,
                                  name: (0, c.m1)(t, g.default, m.A),
                                  private: t.type === y.rbe.PRIVATE_THREAD,
                                  guildId: t.guild_id,
                                  parentId: t.parent_id,
                                  createdAt: h.default.extractTimestamp(t.id),
                                  lastSeenAt: Date.now(),
                                  lastActivityAt: h.default.extractTimestamp(t.lastMessageId ?? t.id),
                              });
                          }
                      },
                      onContextMenu: (e) => {
                          (0, _.jA)(e, (e) =>
                              (0, r.jsx)(i.W, {
                                  ...e,
                                  navId: "cap-guild-thread",
                                  "aria-label": "Cap",
                                  onClose: _.Z_,
                                  onSelect: _.Z_,
                                  children: (0, r.jsx)(l.Dr, {
                                      id: "cap-settings",
                                      label: "Settings",
                                      icon: s.SettingsIcon,
                                      leadingAccessory: { type: "icon", icon: s.SettingsIcon },
                                      action: () => (0, I.Ay)(),
                                  }),
                              }),
                          );
                      },
                  })
                : null;
        },
    },
);
