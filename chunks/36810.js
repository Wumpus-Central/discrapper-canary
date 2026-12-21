var i = n(991690),
    r = n(878014),
    a = n(111534);
n(754027);
var s = n(333807),
    l = n(957959),
    o = n(636401),
    d = n(90924),
    c = n(216132),
    u = n(901092),
    _ = n(652215);
function E(e) {
    return f(e, { anySurface: !1, allowConjureMain: !1 });
}
function f(e, t) {
    let n,
        { anySurface: E, allowConjureMain: f } = t;
    if (((0, d.lG)(e.transport), (0, d.D2)(e.application), !(0, r.D)(e.application)))
        throw new o.A({ errorCode: _.Lw6.UNAUTHORIZED_FOR_APPLICATION }, "This application cannot access this API");
    if (!(0, u.A)(e)) throw new o.A({ errorCode: _.Lw6.INVALID_COMMAND }, "command requires an embedded app frame");
    let A = E
        ? null != (n = (0, c.A)(e)) && n.applicationId === e.application.id
            ? n
            : null
        : (function (e, t) {
              let n = (0, c.A)(e);
              if (null == n || n.applicationId !== e.application.id) return null;
              let r = n.applicationId === a.A.getBuilderPreviewApplicationId() || n.data.runsInBackground;
              switch (n.surface.type) {
                  case i.U.APP_CHANNEL:
                  case i.U.VOICE_CHANNEL:
                      if ("0" === n.surface.channelId) return r ? n : null;
                      return n;
                  case i.U.OVERLAY:
                      return n;
                  case i.U.MAIN:
                      if (t && !(0, l.A)(n.surface) && (0, s.A)(n.applicationId)) return n;
                      return r ? n : null;
                  case i.U.DEMO:
                  case i.U.INTERACTION_MODAL:
                      return null;
                  default:
                      return (n.surface, null);
              }
          })(e, f);
    if (null == A)
        throw new o.A({ errorCode: _.Lw6.UNAUTHORIZED_FOR_APPLICATION }, "Command not available for this application");
    return { frame: A, iframeId: e.source.iframeId };
}
n.d(
    t,
    {},
    {
        $b: function (e) {
            return f(e, { anySurface: !0, allowConjureMain: !1 });
        },
        Ay: E,
        aY: function (e) {
            return f(e, { anySurface: !1, allowConjureMain: !0 });
        },
        we: function (e) {
            try {
                return E(e);
            } catch (e) {
                if (e instanceof o.A) return null;
                throw e;
            }
        },
    },
);
