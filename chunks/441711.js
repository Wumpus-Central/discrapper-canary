n.d(t, { A: () => h });
var i = n(765178),
    r = n(439372),
    a = n(308528),
    s = n(711950),
    l = n(264686),
    o = n(793574),
    d = n(486020),
    u = n(652215),
    c = n(146587);
function _(e, t, n) {
    l.default.showNotification(
        d.Ay.getUserAvatarURL(e),
        e.username,
        t,
        {},
        { omitViewTracking: !0, omitClickTracking: !0, tag: e.id, onClick: n, isUserAvatar: !0 },
    );
}
function E(e) {
    let { relationship: t } = e,
        r = t.userIgnored;
    if (t.type === u.eA$.PENDING_INCOMING && !r) {
        var a;
        (i.O.announce(c.intl.formatToPlainString(c.t.zH0kC7, { username: t.user.username })),
            _((a = t.user), c.intl.string(c.t["t3+Af3"]), () => {
                {
                    let { openUserProfileModal: e } = n(100663);
                    e({ userId: a.id, sourceAnalyticsLocations: [o.A.FRIEND_REQUEST_NOTIFICATION] });
                }
                s.A.transitionToSection(u.m3P.PENDING, { explicit: !0 });
            }));
    }
}
function f(e) {
    let { user: t } = e;
    (i.O.announce(c.intl.formatToPlainString(c.t["/+7xky"], { username: t.username })),
        _(t, c.intl.string(c.t.MYr3Ka), () => {
            a.default.openPrivateChannel({ recipientIds: t.id });
        }));
}
class A extends r.A {
    actions = { RELATIONSHIP_ADD: E, FRIEND_REQUEST_ACCEPTED: f };
}
let h = new A();
