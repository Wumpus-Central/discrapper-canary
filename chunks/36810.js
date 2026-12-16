var i = n(991690),
    r = n(878014),
    a = n(111534);
n(754027);
var s = n(636401),
    l = n(90924),
    o = n(216132),
    d = n(901092),
    c = n(652215);
function u(e) {
    return _(e, !1);
}
function _(e, t) {
    let n;
    if (((0, l.lG)(e.transport), (0, l.D2)(e.application), !(0, r.D)(e.application)))
        throw new s.A({ errorCode: c.Lw6.UNAUTHORIZED_FOR_APPLICATION }, "This application cannot access this API");
    if (!(0, d.A)(e)) throw new s.A({ errorCode: c.Lw6.INVALID_COMMAND }, "command requires an embedded app frame");
    let u = t
        ? null != (n = (0, o.A)(e)) && n.applicationId === e.application.id
            ? n
            : null
        : (function (e) {
              let t = (0, o.A)(e);
              if (null == t || t.applicationId !== e.application.id) return null;
              let n = t.applicationId === a.A.getBuilderPreviewApplicationId() || t.data.runsInBackground;
              switch (t.surface.type) {
                  case i.U.APP_CHANNEL:
                  case i.U.VOICE_CHANNEL:
                      if ("0" === t.surface.channelId) return n ? t : null;
                      return t;
                  case i.U.OVERLAY:
                      return t;
                  case i.U.MAIN:
                      return n ? t : null;
                  case i.U.DEMO:
                  case i.U.INTERACTION_MODAL:
                      return null;
                  default:
                      return (t.surface, null);
              }
          })(e);
    if (null == u)
        throw new s.A({ errorCode: c.Lw6.UNAUTHORIZED_FOR_APPLICATION }, "Command not available for this application");
    return { frame: u, iframeId: e.source.iframeId };
}
n.d(
    t,
    {},
    {
        $b: function (e) {
            return _(e, !0);
        },
        Ay: u,
        we: function (e) {
            try {
                return u(e);
            } catch (e) {
                if (e instanceof s.A) return null;
                throw e;
            }
        },
    },
);
