n.d(t, { A: () => A });
var i = n(587895),
    r = n(568598),
    a = n(709055),
    s = n(976860),
    l = n(991898),
    o = n(933958),
    d = n(851907),
    u = n(969151),
    c = n(277344),
    _ = n(108959),
    E = n(5867),
    f = n(652215);
function A(e, t) {
    let n = o.Ay.getSelfEmbeddedActivityForLocation(t);
    if (null == n) return;
    let A = i.A.getApplication(n.applicationId),
        h = (0, u.H)(n.location),
        I = (0, d.Ay)({ application: A, channelId: h });
    null != I
        ? (0, a.A)(I)
        : null != h &&
          ((0, s.pX)(f.BVt.CHANNEL(e, h)),
          (0, _.A)(h)
              ? (0, c.A)(h, (0, r.Qt)({ applicationId: n.applicationId, instanceId: n?.compositeInstanceId }))
              : (0, l.gk)(E.Gd.PANEL));
}
